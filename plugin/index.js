// dsh-plugin-deposon — Cordis plugin entry for DeepSeek Harness (dsh).
//
// Everything-is-a-plugin contract: this module named-exports `apply(ctx, config)`.
// When the Cordis loader mounts the bundle entry declared in cordis.patch.yml,
// it calls `apply` with a context through which the plugin registers what it
// contributes. The plugin exposes the deposon pre-registered gates self-test
// (pure arithmetic, no external data, no network) as an agent-callable surface.
//
// Preview-era note: dsh is in developer preview with announced breaking
// changes. Registration APIs are propped on the current contract first and probed
// defensively across known legacy shapes as a bottom path; the Cordis `apply`
// contract and config consumption are the stable surface.
//
// 0.2.x/0.3.0 adaptation (window 队66, 2026-12-17, aligned against upstream
// 0.3.0-rc.3/master d87fa15 docs): commands register via
// ctx.commands.register(CommandDefinition) (legacy ctx.command(...).action kept as
// bottom path); the gate tool carries the full ToolDefinition (output.render
// projection + execute(args, exec) forwarding exec.signal for cooperative
// cancellation + optional timeoutMs); plugin-owned resources move to ctx.effect()
// disposers (ctx.on('ready'/'dispose') kept as bottom path); a Standard Schema
// `Config` validator is exported (additive-only, 14 declared keys across the
// preview.10/11/12 generations, unknown keys pass through).
//
// MCP wiring — 乙径 (window 队74, 2026-12-17; PI 1217 09:18 §1.3-6 ruling 「甲，乙」:
// interface generation = 0.2/0.3 new-generation face, MCP wiring = native hosting):
// the condensate-field MCP server (mcp/mcp_server.py) is contributed to the
// harness's native McpServerManager via ctx.mcpManager.register('deposon', entry).
// The manager spawns the server for the plugin's lifetime, owns the stdio JSON-RPC
// exchange, and adapts the discovered tools into the harness tool registry under
// the `mcp__deposon__` namespace. The former self-spawn + forwarding path (甲径)
// is fully retired — 0 spawn-forwarding residue. Counts-only brief liveness is
// preserved by watching the ledger file (fs.watch) instead of hooking tool calls
// (which the plugin no longer sees); the human audit command runs through
// mcp/thermo_cli.py (CLI face, same audit_text rendering — 0 MCP coupling).
//
// Python interpreter resolution (队74 修面; 队53 real-host re-verification defect
// face, 队92 乙-4 adjudicated 修面向): non-interactive sessions on conda hosts
// often expose no bare `python3` on PATH (the real-host update-path run hit
// exactly this: `spawn python3` → ENOENT → post-install selfcheck FAIL →
// fail-loud rollback, deterministic 4/4). Resolution chain: explicit
// config.python / DEPOSON_PYTHON → `python3` → `python` → well-known conda/system
// interpreter locations. Every fallback warns loudly, the resolved face is
// recorded (`python#<resolved>`), and no usable interpreter at all fails loudly
// at every spawn face with the probed list. 0 silent substitution.
//
// rc.4 inject adaptation ([适配] window 队209, 2026-12-21; host evidence
// win_inject209 ev02 + cordis lib/index.js ReflectService.handler.get): a Cordis
// service property (ctx.commands / ctx.tools / ctx.systemPrompt / ctx.mcpManager)
// resolves only inside a fiber that declares it — any other access throws
// `cannot get property "<name>" without inject` (the rc.4 host-load failure of
// window 队192: registerCommand L235). Each service face below therefore
// registers through `ctx.inject([name], (scoped) => ...)` — the upstream
// optional-face form (dsh-plan-mode: ctx.inject(["commands"], (commandCtx) =>
// commandCtx.commands.register(...)); dsh-mcp-client: ctx.inject(["systemPrompt"],
// ...)) — as a child fiber that runs once its service exists and stays PENDING on
// a profile that does not carry it (no throw at mount; the face never activates).
// Mixin faces (ctx.effect / ctx.on / ctx.inject), ctx.logger and ctx.get need no
// inject. Hosts without `ctx.inject` (pre-inject contract) take the direct path
// unchanged, including the preview-era legacy faces kept as bottom path there.

import { spawn, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, statSync, watch as fsWatch } from 'node:fs'
import os from 'node:os'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

export const name = 'dsh-plugin-deposon'

export const usage = `
deposon habit-probe harness for dsh:
- deposon-gate-check / deposon_gate_check: run the pre-registered gates
  arithmetic self-test (tests/test_gates.py — pure math, no external data).
- thermo face (preview.10, living-water habit + phantom limb), hosted natively:
  the plugin registers mcp/mcp_server.py with ctx.mcpManager (server name
  "deposon"), so the harness hosts it and exposes its tools under the
  mcp__deposon__ namespace: deposon_habit_write / deposon_habit_read /
  deposon_thermo_audit / deposon_thermo_settle. 0 self-spawn forwarding.
- commands: deposon-belief (print the belief block) and deposon-thermo-audit
  (read-only audit via mcp/thermo_cli.py);
  the phantom-limb belief block is injected as a system-prompt section and a
  counts-only brief (live rows / phantom limbs) as runtime context, refreshed
  whenever the ledger file changes.
Configuration (via cordis.patch.yml config or DEPOSON_* env):
- python: preferred interpreter (default "python3", env DEPOSON_PYTHON; a
  resolution chain falls back across python3/python/conda-system locations,
  every fallback warns)
- timeoutMs: self-test timeout in ms (default 120000, env DEPOSON_TIMEOUT_MS)
- ledger: ledger path (default ~/.deposon/ledger.jsonl, env DEPOSON_LEDGER)
- lang: belief block language zh|en|both (default zh, env DEPOSON_PL_LANG)
- belief: inject the belief block (default true, env DEPOSON_BELIEF)
- brief: counts-only runtime context (default true, env DEPOSON_THERMO_BRIEF)
- footer: thermodynamic footer on write/read receipts (default true, env DEPOSON_THERMO_FOOTER)
- thermo: thermodynamic parameters as a JSON string (env DEPOSON_THERMO)
- toolTimeoutMs: per MCP tool-call timeout in ms (default 60000, env DEPOSON_TOOL_TIMEOUT_MS)
Update/upgrade (preview.12, deepseek-harness contract):
- node plugin/update.mjs selfcheck | plan | apply --src <path|url> | rollback
  (version/dependency/config/rollback-plane checks; ledger data is never migrated
  in place — append-only, era-separated by design)
`.trim()

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

// ---------------------------------------------------------------------------
// Thermo face (preview.10): living-water habit organ + phantom-limb belief block.
//
// Single source of truth = mcp/mcp_server.py (stdio JSON-RPC 2.0, line-delimited).
// The plugin hosts it through the harness's native McpServerManager (乙径): the
// manager spawns the server for the plugin's lifetime and adapts its tools into
// the harness tool registry under the mcp__deposon__ namespace, so the model sees
// exactly the MCP tool surface and one ledger semantics (gate, dissipation,
// phantom lines, self-settling conservation core). The plugin keeps the prompt
// faces (belief block, counts-only brief) and the human command faces; the MCP
// protocol exchange itself is owned by the harness.
// ---------------------------------------------------------------------------
// Version self-report (preview.12): read package.json — the update/upgrade path
// must never carry a hand-written version string (drift = lie).
const PKG_VERSION = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version

const MCP_SERVER = path.join(ROOT, 'mcp', 'mcp_server.py')
const THERMO_CLI = path.join(ROOT, 'mcp', 'thermo_cli.py')
const MCP_SERVER_NAME = 'deposon'
const MCP_TOOL_NAMES = [
  'deposon_habit_write',
  'deposon_habit_read',
  'deposon_thermo_audit',
  'deposon_thermo_settle',
]
const BELIEF_SECTION = 'deposon:phantom-belief'
const BRIEF_CONTEXT = 'deposon:thermo-brief'
// dsh-system-prompt section orders: MCP_SERVERS 3100, TOOLS_SDK 5000; runtime
// contexts: SUBAGENT_DELEGATION 120, HARNESS_SOURCE 200 (see @deepseek-ai/dsh-system-prompt).
const BELIEF_ORDER = 3150
const BRIEF_ORDER = 130

/** Model-facing text of one MCP tools/call result (text blocks joined by newline). */
function extractText(result) {
  const content = Array.isArray(result?.content) ? result.content : []
  return content
    .filter((c) => c && c.type === 'text' && typeof c.text === 'string')
    .map((c) => c.text)
    .join('\n')
}

// ---------------------------------------------------------------------------
// Python interpreter resolution (队74 修面 — 队53 复验缺陷修面·队92 乙-4 定谳采).
// ---------------------------------------------------------------------------
const PY_VERSION_ARGS = ['-c', 'import sys; sys.stdout.write(str(sys.version_info[0]) + "." + str(sys.version_info[1]))']

function pythonUsable(cmd) {
  try {
    const r = spawnSync(cmd, PY_VERSION_ARGS, { timeout: 15000 })
    return r.status === 0 && /^\d+\.\d+/.test(String(r.stdout ?? ''))
      ? String(r.stdout).trim()
      : null
  } catch { return null }
}

function pyCandidates(preferred) {
  const list = []
  const push = (c) => { if (c && !list.includes(c)) list.push(c) }
  push(preferred)
  push('python3')
  push('python')
  // conda roots first (host layout evidence: interpreters frequently live under a
  // conda root that non-interactive sessions do not carry on PATH), then system paths.
  for (const root of [process.env.CONDA_PREFIX, path.join(os.homedir(), 'miniconda3'), path.join(os.homedir(), 'anaconda3'), '/opt/miniconda3', '/opt/anaconda3']) {
    if (!root) continue
    push(path.join(root, 'bin', 'python3'))
    push(path.join(root, 'bin', 'python'))
  }
  push('/usr/local/bin/python3')
  push('/usr/bin/python3')
  push('/usr/local/bin/python')
  push('/usr/bin/python')
  return list
}

let _pyCache = null
/**
 * Resolve a usable python interpreter. First candidate that answers wins; every
 * fallback warns loudly; nothing usable => { resolved: null } and every spawn
 * face fails loudly with the probed list (0 silent substitution).
 */
function resolvePython(preferred, ctx) {
  const key = preferred ?? ''
  if (_pyCache && _pyCache.key === key) return _pyCache
  const probed = []
  let resolved = null
  let version = null
  for (const cand of pyCandidates(preferred)) {
    const ver = pythonUsable(cand)
    probed.push(`${cand}${ver ? ` (${ver})` : ' (unusable)'}`)
    if (ver && !resolved) { resolved = cand; version = ver }
  }
  if (resolved && resolved !== (preferred ?? 'python3')) {
    ctx?.logger?.warn?.(
      `deposon: preferred python "${preferred ?? 'python3'}" unusable — resolved "${resolved}" (${version}) [probed: ${probed.join('; ')}]`)
  } else if (!resolved) {
    ctx?.logger?.warn?.(
      `deposon: no usable python interpreter found [probed: ${probed.join('; ')}] — gates self-test and the MCP server face will fail loudly until one is available (config python / DEPOSON_PYTHON)`)
  }
  _pyCache = { key, resolved, version, probed }
  return _pyCache
}

/** Phantom-limb belief block — read from mcp/phantom_limb.{zh,en}.txt (single text source with the MCP face). */
function beliefText(lang) {
  const read = (l) => readFileSync(path.join(ROOT, 'mcp', `phantom_limb.${l}.txt`), 'utf8')
  if (lang === 'both') return read('zh').trimEnd() + '\n\n' + read('en')
  if (lang === 'zh' || lang === 'en') return read(lang)
  throw new Error(`DEPOSON_PL_LANG must be zh|en|both, got ${JSON.stringify(lang)}`)
}

function flagOn(value, fallback) {
  if (value === undefined || value === null) return fallback
  if (typeof value === 'boolean') return value
  return !['0', 'false', 'no', 'off'].includes(String(value).toLowerCase())
}

/** dsh ToolDefinition (0.2+/0.3 contract): mandatory `output` declaration, `execute(args, exec)`
 * forwarding `exec.signal` for cooperative cancellation, optional collaborative `timeoutMs`. */
function toolDefinition(spec, invoke, timeoutMs) {
  return {
    name: spec.name,
    description: spec.description,
    parameters: spec.inputSchema,
    output: {
      schema: {
        type: 'object',
        properties: { content: { type: 'array', items: {} } },
        required: ['content'],
        additionalProperties: false,
      },
      render: (_args, value) => [{ type: 'text', text: extractText(value) }],
    },
    ...(Number.isFinite(timeoutMs) && timeoutMs > 0 ? { timeoutMs } : {}),
    async execute(args, exec) {
      const a = (typeof args === 'object' && args !== null && !Array.isArray(args)) ? args : {}
      const res = await invoke(a, exec?.signal)
      if (res && res.isError) throw new Error(extractText(res) || `${spec.name} failed`)
      return { content: Array.isArray(res?.content) ? res.content : [] }
    },
  }
}

/** Human command registration, converged on the 0.2+ CommandsRuntime contract
 * (ctx.commands.register(CommandDefinition) → CommandResult), with the preview-era
 * ctx.command(name, desc) + .action(fn) face kept as the bottom path.
 * [适配] rc.4: the face registers inside ctx.inject(['commands']) (child fiber);
 * hosts without ctx.inject keep the direct path + legacy face below. */
function registerCommand(ctx, def, legacy, registered) {
  const warn = (e) => ctx?.logger?.warn?.(`deposon: commands.register skipped for ${def.name}: ${e?.message ?? e}`)
  const register = (commands) => {
    commands.register({
      name: def.name,
      description: def.description,
      handler: async (invocation) => {
        try {
          const out = await def.run(invocation)
          return {
            kind: 'success',
            text: typeof out === 'string' ? out : JSON.stringify(out, null, 2),
          }
        } catch (e) {
          return { kind: 'error', text: `${def.name} failed: ${e?.message ?? e}` }
        }
      },
    })
    registered.push(`ctx.commands.register#${def.name}`)
    ctx?.logger?.info?.(`deposon: commands face active — ${def.name} registered`)
  }
  if (typeof ctx?.inject === 'function') {
    ctx.inject(['commands'], (c) => {
      try { register(c.commands) } catch (e) { warn(e) }
    })
    return
  }
  // pre-inject hosts: direct service probe (primary), then legacy function-style
  // registration (no current-doc backing) as the bottom path.
  const commands = ctx?.commands
  if (commands && typeof commands.register === 'function') {
    try {
      register(commands)
      return
    } catch (e) {
      warn(e)
    }
  }
  try {
    if (typeof ctx.command === 'function') legacy()
  } catch (e) {
    ctx?.logger?.warn?.(`deposon: command ${def.name} registration skipped: ${e?.message ?? e}`)
  }
}

function makeThermoFace(ctx, config, base) {
  const env = process.env
  const ledger = config.ledger ?? env.DEPOSON_LEDGER ?? path.join(os.homedir(), '.deposon', 'ledger.jsonl')
  const lang = config.lang ?? env.DEPOSON_PL_LANG ?? 'zh'
  const beliefOn = flagOn(config.belief ?? env.DEPOSON_BELIEF, true)
  const briefOn = flagOn(config.brief ?? env.DEPOSON_THERMO_BRIEF, true)
  const footerOn = flagOn(config.footer ?? env.DEPOSON_THERMO_FOOTER, true)
  const thermo = config.thermo ?? env.DEPOSON_THERMO ?? null
  const timeoutMs = Number(config.toolTimeoutMs ?? env.DEPOSON_TOOL_TIMEOUT_MS ?? 60000)
  // ---- 执行器代（preview.11·v3 落地序 §6.3＋v3.1 D17＋v3.1.1 D23/D24）----
  // executor=false ⇒ preview.10 账面（明文 JSONL·实验线 E-off 臂）；pool＝在场池（DEK keystore）。
  const executorOn = flagOn(config.executor ?? env.DEPOSON_EXECUTOR, true)
  const pool = config.pool ?? env.DEPOSON_POOL ?? (ledger + '.pool')
  const gPolicy = config.gPolicy ?? env.DEPOSON_G_POLICY ?? 'p1'                    // 'p1' | 'off'
  const qRef = Number(config.qRef ?? env.DEPOSON_Q_REF ?? 0)                        // 0＝沿参数面 Q
  const massBucket = flagOn(config.massBucket ?? env.DEPOSON_MASS_BUCKET, false)
  const phantomForm = config.phantomForm ?? env.DEPOSON_PHANTOM_FORM ?? 'kout'      // 'kout' | 'kin'
  const kinScope = config.kinScope ?? env.DEPOSON_KIN_SCOPE ?? 'multi'              // 'multi' | 'single-writer'
  const addrSchema = flagOn(config.addrSchema ?? env.DEPOSON_ADDR_SCHEMA, true)
  const principal = config.principal ?? env.DEPOSON_PRINCIPAL ?? null
  const registered = base.registered

  // Full environment for plugin-side one-shot spawns (spawn replaces env entirely).
  const childEnv = {
    ...env,
    PYTHONIOENCODING: 'utf-8',
    CONDENSATE_LEDGER: ledger,
    DEPOSON_PL_LANG: lang,
    DEPOSON_THERMO_FOOTER: footerOn ? '1' : '0',
    DEPOSON_EXECUTOR: executorOn ? '1' : '0',
    DEPOSON_POOL: pool,
    DEPOSON_G_POLICY: gPolicy,
    DEPOSON_MASS_BUCKET: massBucket ? '1' : '0',
    DEPOSON_PHANTOM_FORM: phantomForm,
    DEPOSON_KIN_SCOPE: kinScope,
    DEPOSON_ADDR_SCHEMA: addrSchema ? '1' : '0',
  }
  if (qRef > 0) childEnv.DEPOSON_Q_REF = String(qRef)
  if (principal) childEnv.DEPOSON_PRINCIPAL = principal
  if (thermo) childEnv.DEPOSON_THERMO = typeof thermo === 'string' ? thermo : JSON.stringify(thermo)
  else delete childEnv.DEPOSON_THERMO

  // Delta environment for the hosted MCP server: the McpServerManager merges the
  // entry's env over its scrubbed parent env (upstream mcp-client transport.ts
  // buildChildEnv), so only the deltas ship here.
  const mcpEnv = {
    PYTHONIOENCODING: 'utf-8',
    CONDENSATE_LEDGER: ledger,
    DEPOSON_PL_LANG: lang,
    DEPOSON_THERMO_FOOTER: footerOn ? '1' : '0',
    DEPOSON_EXECUTOR: executorOn ? '1' : '0',
    DEPOSON_POOL: pool,
    DEPOSON_G_POLICY: gPolicy,
    DEPOSON_MASS_BUCKET: massBucket ? '1' : '0',
    DEPOSON_PHANTOM_FORM: phantomForm,
    DEPOSON_KIN_SCOPE: kinScope,
    DEPOSON_ADDR_SCHEMA: addrSchema ? '1' : '0',
  }
  if (qRef > 0) mcpEnv.DEPOSON_Q_REF = String(qRef)
  if (principal) mcpEnv.DEPOSON_PRINCIPAL = principal
  if (thermo) mcpEnv.DEPOSON_THERMO = typeof thermo === 'string' ? thermo : JSON.stringify(thermo)

  try { mkdirSync(path.dirname(ledger), { recursive: true }) } catch { /* dir may already exist */ }

  // ---- MCP wiring — 乙径 (native McpServerManager hosting; 甲径 retired, 0 residue) ----
  const entry = {
    transport: 'stdio',
    command: base.python,
    args: [MCP_SERVER],
    cwd: ROOT,
    env: mcpEnv,
    toolLoading: 'eager',
    ...(Number.isFinite(timeoutMs) && timeoutMs > 0 ? { toolCallTimeoutMs: timeoutMs } : {}),
  }
  let unregister = null
  const registerMcp = (manager) => {
    unregister = manager.register(MCP_SERVER_NAME, entry)
    registered.push(`ctx.mcpManager.register#${MCP_SERVER_NAME}`)
    ctx?.logger?.info?.(`deposon: mcpManager face active — MCP server "${MCP_SERVER_NAME}" hosted`)
  }
  if (typeof ctx?.inject === 'function') {
    // [适配] rc.4: optional face as a child fiber — activates on profiles that
    // carry the MCP manager, stays PENDING elsewhere (0 spawn fallback by design).
    // The manager hands the disposer to the caller: the child fiber owns it.
    ctx.inject(['mcpManager'], (c) => {
      try {
        registerMcp(c.mcpManager)
        c.effect(
          () => () => { try { unregister?.() } catch { /* idempotent disposer */ } unregister = null },
          'deposon: mcpManager.register disposer',
        )
      } catch (e) {
        ctx?.logger?.warn?.(`deposon: mcpManager registration failed — the condensate-field tools will not be hosted (${e?.message ?? e})`)
      }
    })
  } else {
    const manager = ctx?.mcpManager
    if (manager && typeof manager.register === 'function') {
      try {
        registerMcp(manager)
      } catch (e) {
        ctx?.logger?.warn?.(`deposon: mcpManager registration failed — the condensate-field tools will not be hosted (${e?.message ?? e})`)
      }
    } else {
      ctx?.logger?.warn?.(
        'deposon: ctx.mcpManager unavailable — the condensate-field MCP tools are not hosted on this host ' +
        '(0.2+/0.3 native hosting face). No self-spawn fallback by design (乙径 ruling: 0 spawn-forwarding residue); ' +
        'upgrade the harness or configure the server as a configured MCP server.')
    }
  }

  // Counts-only runtime context (live rows / phantom limbs): cached text refreshed
  // asynchronously (never blocks prompt assembly on a child process). Liveness face:
  // watch the ledger's directory — writes/updates land through the hosted MCP server,
  // which the plugin no longer observes directly (甲径 hook retired with the wire).
  let briefCache = ''
  let refreshing = false
  function refreshBrief() {
    if (!briefOn || refreshing) return
    try {
      if (!existsSync(ledger) || statSync(ledger).size === 0) return
    } catch { return }
    refreshing = true
    const child = spawn(base.python, [THERMO_CLI, 'brief'], {
      cwd: ROOT,
      stdio: ['ignore', 'pipe', 'ignore'],
      env: childEnv,
    })
    let out = ''
    child.stdout.setEncoding('utf8')
    child.stdout.on('data', (d) => { out += d })
    child.on('error', () => { refreshing = false })
    child.on('close', () => {
      refreshing = false
      const t = out.trim()
      if (t) briefCache = t
    })
  }

  let briefWatcher = null
  let briefWatchDebounce = null
  if (briefOn) {
    try {
      const dir = path.dirname(ledger)
      const name = path.basename(ledger)
      briefWatcher = fsWatch(dir, (event, file) => {
        if (file && file !== name) return
        if (briefWatchDebounce) clearTimeout(briefWatchDebounce)
        briefWatchDebounce = setTimeout(refreshBrief, 250)
      })
      briefWatcher?.unref?.()
      registered.push('fs.watch#thermo-brief')
    } catch (e) {
      ctx?.logger?.warn?.(`deposon: ledger watch unavailable (${e?.message ?? e}) — the brief refreshes at mount and after audit runs only`)
    }
  }

  // One-shot thermo CLI runner (audit face for the human command; the CLI renders
  // the same audit_text as the hosted server's tool — 0 MCP coupling, 0 forwarding).
  function runThermoCli(action, { signal, json = false, close = false } = {}) {
    return new Promise((resolve) => {
      const args = [THERMO_CLI, action]
      if (json) args.push('--json')
      if (close) args.push('--close')
      const child = spawn(base.python, args, {
        cwd: ROOT,
        stdio: ['ignore', 'pipe', 'pipe'],
        env: childEnv,
      })
      let out = ''
      let err = ''
      let onAbort = null
      const finish = () => { if (onAbort) signal.removeEventListener('abort', onAbort) }
      const timer = setTimeout(() => { child.kill('SIGKILL') }, Number(base.toolTimeoutMs) || 60000)
      if (signal) {
        const abort = () => child.kill('SIGKILL')
        if (signal.aborted) child.kill('SIGKILL')
        else { onAbort = abort; signal.addEventListener('abort', abort, { once: true }) }
      }
      child.stdout.setEncoding('utf8')
      child.stderr.setEncoding('utf8')
      child.stdout.on('data', (d) => { out += d })
      child.stderr.on('data', (d) => { err += d })
      child.on('error', (e) => {
        clearTimeout(timer)
        finish()
        resolve({ ok: false, error: `spawn failed: ${e?.message ?? e}` })
      })
      child.on('close', (code, sig) => {
        clearTimeout(timer)
        finish()
        resolve({ ok: code === 0, exitCode: code, signal: sig ?? null, text: out, stderrTail: err.slice(-2000) })
      })
    })
  }

  // Phantom-limb belief block as a system-prompt section (0 habit data: protocol text only).
  let belief = null
  if (beliefOn) belief = beliefText(lang)
  // [适配] rc.4: both prompt faces register inside one ctx.inject(['systemPrompt'])
  // child fiber; hosts without ctx.inject take the direct guarded path.
  const registerPrompt = (sp) => {
    if (beliefOn && sp && typeof sp.section === 'function') {
      try {
        sp.section({ name: BELIEF_SECTION, order: BELIEF_ORDER, text: belief, interpolate: false })
        registered.push(`ctx.systemPrompt.section#${BELIEF_SECTION}`)
      } catch (e) {
        ctx?.logger?.warn?.(`deposon: system-prompt section skipped: ${e?.message ?? e}`)
      }
    }
    if (briefOn && sp && typeof sp.context === 'function') {
      try {
        sp.context({ name: BRIEF_CONTEXT, order: BRIEF_ORDER, text: () => briefCache, interpolate: false, required: false })
        registered.push(`ctx.systemPrompt.context#${BRIEF_CONTEXT}`)
      } catch (e) {
        ctx?.logger?.warn?.(`deposon: system-prompt context skipped: ${e?.message ?? e}`)
      }
    }
    ctx?.logger?.info?.(`deposon: systemPrompt face active — section=${beliefOn && !!sp?.section} context=${briefOn && !!sp?.context}`)
  }
  if (typeof ctx?.inject === 'function') {
    ctx.inject(['systemPrompt'], (c) => registerPrompt(c.systemPrompt))
  } else {
    registerPrompt(ctx?.systemPrompt)
  }

  // Human-facing commands (R-1 CommandDefinition contract; legacy face kept as bottom
  // path inside registerCommand): print the belief block / run the read-only audit.
  if (beliefOn) {
    registerCommand(
      ctx,
      {
        name: 'deposon-belief',
        description: 'print the deposon phantom-limb belief block injected into the system prompt',
        run: () => beliefText(lang),
      },
      () => {
        const cmd = ctx.command('deposon-belief', 'print the deposon phantom-limb belief block injected into the system prompt')
        if (cmd && typeof cmd.action === 'function') {
          cmd.action(() => beliefText(lang))
          registered.push('ctx.command#deposon-belief')
        }
      },
      registered,
    )
  }
  registerCommand(
    ctx,
    {
      name: 'deposon-thermo-audit',
      description: 'read-only thermodynamic audit of the deposon living-water ledger (self-settling, no external reconciliation)',
      run: async (invocation) => {
        const r = await runThermoCli('audit', { signal: invocation?.signal })
        if (!r.ok) throw new Error(r.error || r.stderrTail || `thermo audit failed (exit=${r.exitCode ?? 'n/a'})`)
        return r.text.trimEnd()
      },
    },
    () => {
      const cmd = ctx.command('deposon-thermo-audit', 'read-only thermodynamic audit of the deposon living-water ledger (self-settling, no external reconciliation)')
      if (cmd && typeof cmd.action === 'function') {
        cmd.action(() => runThermoCli('audit').then((r) => {
          if (!r.ok) throw new Error(r.error || r.stderrTail || `thermo audit failed (exit=${r.exitCode ?? 'n/a'})`)
          return r.text.trimEnd()
        }))
        registered.push('ctx.command#deposon-thermo-audit')
      }
    },
    registered,
  )

  // I-4 host-side dependency probe (preview.12): when the executor face is on, the
  // MCP server hard-requires cryptography. The server itself fail-louds (stderr +
  // exit 3, no silent downgrade); this probe surfaces the cause at mount time so the
  // operator sees "missing dependency" instead of a bare tool error. Diagnostic only —
  // no automatic downgrade (flipping executor=false here would silently change the
  // experiment's account semantics, which is forbidden).
  if (executorOn) {
    try {
      const probe = spawnSync(base.python, ['-c', 'import cryptography'], { stdio: 'ignore' })
      if (probe.status !== 0) {
        ctx?.logger?.warn?.(
          'deposon: 执行器硬依赖 cryptography 缺失（python -c "import cryptography" 失败）——' +
          'habit 工具调用将明示失败（mcp_server exit 3）。安装 cryptography>=41 或显式设 ' +
          'DEPOSON_EXECUTOR=0 回 preview.10 账面（不自动降级）。')
      }
    } catch { /* probe must never break plugin load */ }
  }

  // Mount-time brief prime + watcher lifecycle (R-7): the plugin-owned resource here
  // is only the ledger watcher (the MCP server belongs to the manager — its lifetime
  // is the plugin fiber by contract). ctx.effect() carries the disposer; the
  // preview-era ctx.on('dispose') face is kept as bottom path.
  refreshBrief()
  const closeWatcher = () => { try { briefWatcher?.close() } catch { /* already gone */ } }
  if (typeof ctx?.effect === 'function') {
    try {
      ctx.effect(() => closeWatcher)
      registered.push('ctx.effect#thermo-brief-watcher')
    } catch (e) {
      ctx?.logger?.warn?.(`deposon: effect registration skipped: ${e?.message ?? e}`)
      try { ctx.on?.('dispose', closeWatcher) } catch { /* lifecycle optional */ }
    }
  } else {
    try { ctx.on?.('dispose', closeWatcher) } catch { /* lifecycle optional */ }
  }

  return {
    // [适配] rc.4: the registration lands asynchronously (inject child fiber), so the
    // handle reports the live state rather than an apply-time snapshot.
    mcp: {
      name: MCP_SERVER_NAME,
      entry,
      get unregister() { return unregister },
      get hosted() { return !!unregister },
    },
    ledger,
    lang,
    belief,
    tools: MCP_TOOL_NAMES,
    brief: () => briefCache,
    refreshBrief,
    audit: (opts) => runThermoCli('audit', opts),
    python: base.python,
    stop: () => {
      try { unregister?.() } catch { /* idempotent disposer */ }
      closeWatcher()
      unregister = null
    },
  }
}

// ---------------------------------------------------------------------------
// Config schema (R-8, dsh 0.2+/0.3 contract): plugins must export a `Config` that
// validates the cordis.yml/patch `config` block before apply runs (fail-loud on a
// bad face — the fiber goes FAILED instead of starting half-configured). This is a
// Standard Schema (v1) validator — the host accepts any Standard Schema validator,
// so no schema dependency is added. Declared face = the additive-only config keys
// across the preview.10/11/12 generations (same three-generation inventory as
// plugin/update.mjs). Unknown keys pass through untouched: the runtime consumes
// config dynamically (env fallbacks per key) and the contract is additive-only.
// ---------------------------------------------------------------------------
const CONFIG_KEY_CHECKS = {
  // preview.10 generation
  python: (v) => typeof v === 'string',
  timeoutMs: (v) => typeof v === 'number' && Number.isFinite(v),
  ledger: (v) => v === null || typeof v === 'string',
  lang: (v) => v === 'zh' || v === 'en' || v === 'both',
  belief: (v) => typeof v === 'boolean' || ['0', '1', 'true', 'false', 'yes', 'no', 'on', 'off'].includes(String(v).toLowerCase()),
  brief: (v) => typeof v === 'boolean' || ['0', '1', 'true', 'false', 'yes', 'no', 'on', 'off'].includes(String(v).toLowerCase()),
  footer: (v) => typeof v === 'boolean' || ['0', '1', 'true', 'false', 'yes', 'no', 'on', 'off'].includes(String(v).toLowerCase()),
  thermo: (v) => v === null || typeof v === 'string' || (typeof v === 'object' && !Array.isArray(v)),
  // preview.11 generation
  executor: (v) => typeof v === 'boolean' || ['0', '1', 'true', 'false', 'yes', 'no', 'on', 'off'].includes(String(v).toLowerCase()),
  pool: (v) => v === null || typeof v === 'string',
  gPolicy: (v) => v === 'p1' || v === 'off',
  addrSchema: (v) => typeof v === 'boolean' || ['0', '1', 'true', 'false', 'yes', 'no', 'on', 'off'].includes(String(v).toLowerCase()),
  principal: (v) => v === null || typeof v === 'string',
  toolTimeoutMs: (v) => typeof v === 'number' && Number.isFinite(v),
  // preview.12 generation: no new patch keys (additive-only release)
}

export const Config = {
  '~standard': {
    version: 1,
    vendor: 'dsh-plugin-deposon',
    validate(value) {
      if (value === undefined || value === null) return { value: {} }
      if (typeof value !== 'object' || Array.isArray(value)) {
        return {
          issues: [{
            message: `config must be an object, got ${Array.isArray(value) ? 'array' : typeof value}`,
          }],
        }
      }
      const issues = []
      for (const [key, check] of Object.entries(CONFIG_KEY_CHECKS)) {
        if (!(key in value)) continue
        if (!check(value[key])) {
          issues.push({ message: `config.${key}: invalid value ${JSON.stringify(value[key])}`, path: [key] })
        }
      }
      return issues.length > 0 ? { issues } : { value }
    },
  },
}

export function apply(ctx, config = {}) {
  const env = process.env
  const opts = {
    python: config.python ?? env.DEPOSON_PYTHON ?? 'python3',
    timeoutMs: Number(config.timeoutMs ?? env.DEPOSON_TIMEOUT_MS ?? 120000),
    script: config.script ?? path.join(ROOT, 'tests', 'test_gates.py'),
  }

  const registered = []

  // Python resolution (队74 修面): first usable candidate wins, fallbacks warn, the
  // resolved face is recorded; nothing usable keeps the preferred name and every
  // spawn face fails loudly with the probed list.
  const py = resolvePython(opts.python, ctx)
  registered.push(`python#${py.resolved ?? 'unresolved'}`)
  const python = py.resolved ?? opts.python

  // Tool body: spawn the gates self-test and return a structured result. `signal`
  // (R-3 ToolRunContext / CommandInvocation.cancellation) cooperatively kills the
  // child; the promise still settles through the normal close path.
  function gateCheck(signal) {
    return new Promise((resolve) => {
      const child = spawn(python, [opts.script], {
        cwd: ROOT,
        stdio: ['ignore', 'pipe', 'pipe'],
      })
      let out = ''
      let err = ''
      let onAbort = null
      const finish = () => {
        if (onAbort) signal.removeEventListener('abort', onAbort)
      }
      const timer = setTimeout(() => {
        child.kill('SIGKILL')
      }, opts.timeoutMs)
      if (signal) {
        const abort = () => child.kill('SIGKILL')
        if (signal.aborted) child.kill('SIGKILL')
        else {
          onAbort = abort
          signal.addEventListener('abort', abort, { once: true })
        }
      }
      child.stdout.on('data', (d) => { out += d })
      child.stderr.on('data', (d) => { err += d })
      child.on('error', (e) => {
        clearTimeout(timer)
        finish()
        resolve({
          ok: false,
          error: `spawn failed: ${e?.message ?? e}${py.resolved ? '' : ` — no usable python interpreter (probed: ${py.probed.join('; ')})`}`,
        })
      })
      child.on('close', (code, sig) => {
        clearTimeout(timer)
        finish()
        resolve({
          ok: code === 0,
          exitCode: code,
          signal: sig ?? null,
          command: `${python} ${opts.script}`,
          stdoutTail: out.slice(-4000),
          stderrTail: err.slice(-2000),
        })
      })
    })
  }

  // Surface 1 — human command (R-1 CommandDefinition contract; legacy ctx.command
  // face kept as bottom path inside registerCommand): /deposon-gate-check
  registerCommand(
    ctx,
    {
      name: 'deposon-gate-check',
      description: 'run the deposon pre-registered gates arithmetic self-test (pure math, no external data)',
      run: async (invocation) => {
        const r = await gateCheck(invocation?.signal)
        if (!r.ok) throw new Error(r.error || `gates self-test failed (exit=${r.exitCode ?? 'n/a'})`)
        return r.stdoutTail.trimEnd() || `gates self-test exit 0 (${python} ${opts.script})`
      },
    },
    () => {
      const cmd = ctx.command(
        'deposon-gate-check',
        'run the deposon pre-registered gates arithmetic self-test (pure math, no external data)',
      )
      if (cmd && typeof cmd.action === 'function') {
        cmd.action(() => gateCheck())
        registered.push('ctx.command#deposon-gate-check')
      }
    },
    registered,
  )

  // Surface 2 — agent tool (R-2/R-3): full ToolDefinition via ctx.tools.register
  // (primary), with the preview-era probe shapes (ctx.${key}.add / .register with the
  // invoke spec) kept as the bottom path. [适配] rc.4: primary face registers inside
  // ctx.inject(['tools']) (child fiber); the bottom path stays for pre-inject hosts.
  const gateToolSpec = {
    name: 'deposon_gate_check',
    description: 'Run the deposon pre-registered gates arithmetic self-test (pure math, no external data, no network)',
    inputSchema: { type: 'object', properties: {}, additionalProperties: true },
  }
  if (typeof ctx?.inject === 'function') {
    ctx.inject(['tools'], (c) => {
      try {
        c.tools.register(toolDefinition(gateToolSpec, async (_args, signal) => {
          const r = await gateCheck(signal)
          return {
            content: [{ type: 'text', text: JSON.stringify(r, null, 2) }],
            isError: !r.ok,
          }
        }, opts.timeoutMs))
        registered.push('ctx.tools.register#deposon_gate_check')
        ctx?.logger?.info?.('deposon: tools face active — deposon_gate_check registered')
      } catch (e) {
        ctx?.logger?.warn?.(`deposon: tools.register skipped for deposon_gate_check: ${e?.message ?? e}`)
      }
    })
  } else {
    try {
      if (ctx?.tools && typeof ctx.tools.register === 'function') {
        ctx.tools.register(toolDefinition(gateToolSpec, async (_args, signal) => {
          const r = await gateCheck(signal)
          return {
            content: [{ type: 'text', text: JSON.stringify(r, null, 2) }],
            isError: !r.ok,
          }
        }, opts.timeoutMs))
        registered.push('ctx.tools.register#deposon_gate_check')
      } else {
        throw new Error('no ctx.tools.register surface')
      }
    } catch (e) {
      // bottom path: preview-era variance (probe known shapes, old spec form)
      for (const key of ['tool', 'tools', 'agentTools']) {
        try {
          const surface = ctx?.[key]
          if (!surface) continue
          const spec = {
            name: gateToolSpec.name,
            description: gateToolSpec.description,
            invoke: () => gateCheck(),
          }
          if (typeof surface.add === 'function') {
            surface.add(spec)
            registered.push(`ctx.${key}.add#deposon_gate_check`)
            break
          }
          if (typeof surface.register === 'function') {
            surface.register(spec)
            registered.push(`ctx.${key}.register#deposon_gate_check`)
            break
          }
        } catch (e2) {
          // defensive: preview-era API drift must not break plugin load
        }
      }
    }
  }

  // Surface 3 — thermo face (preview.10): living-water habit tools hosted by the
  // native McpManager (乙径) + phantom-limb belief block + self-settling audit face.
  const thermo = makeThermoFace(ctx, config, { python, registered, toolTimeoutMs: opts.timeoutMs })

  // Lifecycle: observable evidence that the bundle mounted. Logged directly at load
  // completion — the current lifecycle contract carries no 'ready' event backing
  // (R-7); the ledger watcher disposal runs through its ctx.effect() disposer and the
  // MCP server lifetime is the plugin fiber by manager contract. [适配] rc.4: the
  // service faces (commands ×3 / tools / systemPrompt / mcpManager) are child fibers
  // that register after this line once their service is up (each logs "face active");
  // a profile without the service keeps that face PENDING (mcpManager on base/headless).
  try {
    ctx.logger?.info?.(
      `dsh-plugin-deposon mounted (surfaces: ${registered.join(', ') || 'none'}` +
      (typeof ctx.inject === 'function' ? '; rc.4 inject faces queued: commands/tools/systemPrompt/mcpManager' : '') +
      ')',
    )
  } catch (e) { /* logger optional */ }

  return { root: ROOT, registered, gateCheck, thermo, python }
}
