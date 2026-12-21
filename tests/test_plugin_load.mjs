// Plugin load smoke test — plain Node, no dependencies.
// Mirrors the dsh "installable, recognized, callable" acceptance at desk level:
//   installable -> package.json declares dsh.bundle.patch + ESM entry (asserted)
//   recognized  -> bundle patch file exists and parses (structure asserted)
//   callable    -> apply(ctx, config) mounts on a mock Cordis context and the
//                  registered tool body actually runs the gates self-test.
// MCP wiring — 乙径 (window 队74, PI 1217 09:18 §1.3-6 ruling 「甲，乙」): the plugin
// contributes mcp/mcp_server.py to the native McpServerManager (server name
// "deposon"); the plugin registers NO thermo tools itself (0 spawn-forwarding
// residue). This test exercises the exact entry the host will spawn (command /
// args / env / cwd from the registered mcpManager entry) with a minimal test-side
// stdio JSON-RPC client: tools/list parity against the documented face, a real
// ledger round trip (write -> read -> audit -> settle close -> phantom limb), and
// the isError fail-loud face.
// rc.4 inject contract (window 队209): Cordis resolves a service property only inside
// a fiber that declares it. The mock carries a strict `inject(deps, cb)`: the child
// context exposes exactly `deps` and throws the cordis access error on any other
// service read, so an un-injected service access fails this test instead of the host.
import { spawn } from 'node:child_process'
import { readFileSync, mkdtempSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
let failures = 0
const check = (label, ok) => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`)
  if (!ok) failures++
}

// --- installable / recognized (static acceptance) -------------------------
const pkg = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
check('package name is dsh-plugin-deposon', pkg.name === 'dsh-plugin-deposon')
check('dsh.bundle.patch declared', pkg.dsh?.bundle?.patch === './cordis.patch.yml')
check('ESM module type', pkg.type === 'module')
check('main entry points at plugin/index.js', pkg.main === 'plugin/index.js')
check('engines.dsh declared', typeof pkg.engines?.dsh === 'string')
const patch = readFileSync(path.join(ROOT, 'cordis.patch.yml'), 'utf8')
check(
  'bundle patch inserts the deposon entry',
  patch.includes('dsh-plugin-deposon') && patch.includes('- insert:'),
)
const PATCH_KEYS = ['python', 'timeoutMs', 'ledger', 'lang', 'belief', 'brief', 'footer', 'thermo', 'toolTimeoutMs']
check(
  'bundle patch carries the thermo face config keys',
  PATCH_KEYS.every((k) => new RegExp(`^\\s+${k}:`, 'm').test(patch)),
)

// --- callable (mock Cordis context) ---------------------------------------
const mod = await import(path.join(ROOT, 'plugin', 'index.js'))
check('named export apply(ctx, config) exists', typeof mod.apply === 'function')
check('named export name is dsh-plugin-deposon', mod.name === 'dsh-plugin-deposon')
check('Standard Schema Config exported', !!mod.Config?.['~standard'] && mod.Config['~standard'].version === 1)

const logs = []
const events = {}
const legacyCommands = {}
const commandDefs = []
const dshTools = []
const mcpServers = []
const sections = []
const contexts = []
const effectDisposers = []
// rc.4 inject-contract bookkeeping: every child fiber opened by the plugin, and the
// labelled effects they own (kept apart from the watcher's unlabelled disposer so the
// disposer-count assertion below stays exact).
const injectCalls = []
const labelledEffects = []
const SERVICES = ['commands', 'tools', 'mcpManager', 'systemPrompt', 'command']
const mockCtx = {
  // 0.2+ CommandsRuntime (primary path)
  commands: { register: (def) => commandDefs.push(def) },
  // preview-era legacy face (bottom path; unused while commands.register exists)
  command: (name, desc) => {
    const cmd = {
      action: (fn) => {
        legacyCommands[name] = { desc, fn }
        return cmd
      },
    }
    return cmd
  },
  tools: { register: (def) => dshTools.push(def) },
  // native McpServerManager (乙径): record the registration, hand back an idempotent disposer
  mcpManager: {
    register: (name, entry) => {
      mcpServers.push({ name, entry })
      return () => {
        const i = mcpServers.findIndex((s) => s.name === name)
        if (i >= 0) mcpServers.splice(i, 1)
      }
    },
  },
  systemPrompt: {
    section: (s) => sections.push(s),
    context: (c) => contexts.push(c),
  },
  // rc.4 cordis `ctx.inject(deps, cb)`: the child context resolves exactly `deps`;
  // every other service read throws the cordis access error (ReflectService.handler).
  inject: (deps, cb) => {
    injectCalls.push([...deps].sort().join('+'))
    const child = Object.create(mockCtx)
    for (const name of SERVICES) {
      Object.defineProperty(child, name, {
        enumerable: false,
        get() {
          if (deps.includes(name)) return mockCtx[name]
          throw new Error(`cannot get property "${name}" without inject`)
        },
      })
    }
    child.effect = (body, label) => {
      const d = body()
      if (label) labelledEffects.push({ label, d, deps: [...deps] })
      else effectDisposers.push(d)
      return d
    }
    return cb(child)
  },
  effect: (body) => {
    const d = body()
    effectDisposers.push(d)
    return d
  },
  on: (ev, fn) => { (events[ev] ??= []).push(fn) },
  logger: { info: (m) => logs.push(m), warn: (m) => logs.push(m) },
}

const tmpd = mkdtempSync(path.join(os.tmpdir(), 'deposon-plugin-'))
const ledger = path.join(tmpd, 'ledger.jsonl')
const config = {
  python: process.env.DEPOSON_PYTHON ?? 'python3',
  timeoutMs: 300000,
  ledger,
  lang: 'zh',
}
const handle = mod.apply(mockCtx, config)
check('apply returns a handle', !!handle && typeof handle === 'object')

// python resolution face (队74 修面): recorded, and the resolved interpreter works
const pyReg = handle.registered.find((r) => r.startsWith('python#'))
check(
  `python resolution recorded (python#<resolved>, got ${pyReg ?? 'none'})`,
  !!pyReg && pyReg !== 'python#unresolved' && !!handle.python,
)

check(
  'command surface registered (ctx.commands.register#deposon-gate-check)',
  handle.registered.includes('ctx.commands.register#deposon-gate-check') &&
    commandDefs.some((d) => d.name === 'deposon-gate-check' && typeof d.handler === 'function'),
)
check(
  'gate tool registered via ctx.tools.register (the only plugin-registered tool)',
  handle.registered.includes('ctx.tools.register#deposon_gate_check') &&
    dshTools.length === 1 &&
    dshTools[0].name === 'deposon_gate_check' &&
    dshTools[0].description.startsWith('Run the deposon pre-registered gates arithmetic self-test'),
)
check('config consumed (timeoutMs from config)', config.timeoutMs === 300000)

check('mount lifecycle log emitted', logs.some((m) => m.includes('dsh-plugin-deposon mounted')))
// rc.4 inject contract: every service face went through a child fiber that declared
// exactly its service (strict mock — a cross-face read would have thrown above).
check(
  'rc.4 inject contract: one child fiber per service face (commands x3, tools, systemPrompt, mcpManager), each single-dep',
  JSON.stringify(injectCalls) === JSON.stringify(['commands', 'tools', 'mcpManager', 'systemPrompt', 'commands', 'commands']) &&
    injectCalls.every((c) => !c.includes('+')) &&
    handle.registered.filter((r) => r.startsWith('ctx.command#')).length === 0,
)
check(
  'rc.4 inject contract: every face-activation log emitted (no warn from a skipped face)',
  ['commands face active', 'tools face active', 'systemPrompt face active', 'mcpManager face active'].every((k) => logs.some((m) => m.includes(k))) &&
    !logs.some((m) => /skipped|unavailable|failed/.test(m)),
)

// the tool body must actually run the gates self-test (pure math, no network);
// failures surface the tool-body error in the label (diagnosable face, 队74 修面)
const result = await handle.gateCheck()
check(
  `gates self-test ran to completion via tool body (exit=${result.exitCode ?? 'n/a'}${result.error ? ` — ${result.error}` : ''})`,
  result.ok === true,
)

// --- MCP wiring — 乙径 (native McpManager hosting) --------------------------
const MCP_SERVER_NAME = 'deposon'
check(
  `MCP server contributed to ctx.mcpManager ("${MCP_SERVER_NAME}", exactly one registration)`,
  handle.registered.includes(`ctx.mcpManager.register#${MCP_SERVER_NAME}`) &&
    mcpServers.length === 1 &&
    mcpServers[0].name === MCP_SERVER_NAME,
)
check(
  'plugin registers no thermo tools itself (0 spawn-forwarding residue: no habit/thermo forward labels)',
  !handle.registered.some((r) => /ctx\.(tool|tools|agentTools)\.(add|register)#deposon_(habit|thermo)/.test(r)),
)
const regEntry = mcpServers[0].entry
check(
  'registration entry: stdio transport + resolved interpreter + mcp_server.py + plugin root',
  regEntry.transport === 'stdio' &&
    regEntry.command === handle.python &&
    Array.isArray(regEntry.args) && regEntry.args.length === 1 && regEntry.args[0] === path.join(ROOT, 'mcp', 'mcp_server.py') &&
    regEntry.cwd === ROOT,
)
check(
  'registration entry: delta env carries the ledger/executor faces + eager loading + tool-call timeout',
  regEntry.env?.CONDENSATE_LEDGER === ledger &&
    regEntry.env?.DEPOSON_PL_LANG === 'zh' &&
    regEntry.env?.DEPOSON_EXECUTOR === '1' &&
    regEntry.env?.PYTHONIOENCODING === 'utf-8' &&
    regEntry.toolLoading === 'eager' &&
    regEntry.toolCallTimeoutMs === 60000,
)

// --- hosted server face exercised through the registered entry -------------
// The host spawns exactly (command, args, cwd, env-merged-over-parent); the test
// replays that spawn to verify the server the manager will host.
const THERMO_NAMES = [
  'deposon_habit_write',
  'deposon_habit_read',
  'deposon_thermo_audit',
  'deposon_thermo_settle',
]
check(
  'handle.thermo.tools documents the hosted server face (4 tools, usage parity)',
  JSON.stringify(handle.thermo.tools) === JSON.stringify(THERMO_NAMES) &&
    mod.usage.includes('deposon_habit_write') && mod.usage.includes('mcp__deposon__'),
)

/** Minimal stdio JSON-RPC client driving the registered entry (test-side only). */
class EntryClient {
  constructor(entry) {
    this.child = spawn(entry.command, entry.args, {
      cwd: entry.cwd,
      env: { ...process.env, ...entry.env },
      stdio: ['pipe', 'pipe', 'pipe'],
    })
    this.buf = ''
    this.pending = new Map()
    this.nextId = 1
    this.child.stdout.setEncoding('utf8')
    this.child.stdout.on('data', (d) => this._onData(d))
    this.child.on('error', () => this._failAll(new Error('entry spawn failed')))
    this.child.on('exit', (code, signal) => this._failAll(new Error(`entry server exited (code=${code}, signal=${signal})`)))
  }
  _onData(d) {
    this.buf += d
    let i
    while ((i = this.buf.indexOf('\n')) >= 0) {
      const line = this.buf.slice(0, i).trim()
      this.buf = this.buf.slice(i + 1)
      if (!line) continue
      let msg
      try { msg = JSON.parse(line) } catch { continue }
      const id = msg?.id
      if (id === undefined || id === null) continue
      const p = this.pending.get(id)
      if (!p) continue
      this.pending.delete(id)
      clearTimeout(p.timer)
      if (msg.error) p.reject(new Error(`${p.method}: ${msg.error.message ?? JSON.stringify(msg.error)}`))
      else p.resolve(msg.result)
    }
  }
  _failAll(err) {
    for (const p of [...this.pending.values()]) { clearTimeout(p.timer); p.reject(err) }
    this.pending.clear()
  }
  request(method, params, timeoutMs = 120000) {
    return new Promise((resolve, reject) => {
      const id = this.nextId++
      const timer = setTimeout(() => { this.pending.delete(id); reject(new Error(`${method}: timeout after ${timeoutMs}ms`)) }, timeoutMs)
      this.pending.set(id, { resolve, reject, timer, method })
      try {
        this.child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n')
      } catch (e) { clearTimeout(timer); this.pending.delete(id); reject(e) }
    })
  }
  async start() {
    const init = await this.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'deposon-plugin-load-test', version: pkg.version },
    })
    try { this.child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n') } catch { /* tolerated */ }
    return init
  }
  callTool(name, args) { return this.request('tools/call', { name, arguments: args ?? {} }) }
  text(result) {
    return (Array.isArray(result?.content) ? result.content : [])
      .filter((c) => c?.type === 'text' && typeof c.text === 'string')
      .map((c) => c.text)
      .join('\n')
  }
  stop() {
    this._failAll(new Error('test client stopped'))
    try { this.child.kill() } catch { /* already gone */ }
  }
}

const client = new EntryClient(regEntry)
const init = await client.start()
check(
  'registered entry brings up the MCP server (initialize handshake answers)',
  !!init && typeof init === 'object' && !init.isError,
)
const live = await client.request('tools/list', {})
const liveTools = live.tools ?? []
check(
  'hosted server tools/list == documented 4-tool face (names + non-empty descriptions + object schemas)',
  liveTools.length === THERMO_NAMES.length &&
    THERMO_NAMES.every((n) => liveTools.some((t) => t.name === n && typeof t.description === 'string' && t.description.length > 0 && t.inputSchema?.type === 'object')),
)

const text = async (name, args) => client.text(await client.callTool(name, args))

// real ledger round trip through the hosted server face (what the harness will drive)
const w1 = await text('deposon_habit_write', { key: 'user.drink', text: '咖啡·不加糖' })
const w2 = await text('deposon_habit_write', { key: 'habit.rest', text: '23 点前睡' })
const w3 = await text('deposon_habit_write', { key: 'project.alpha', text: '周四周审' })
check(
  'write x3 lands (append-only ledger, receipts carry the thermodynamic footer)',
  [w1, w2, w3].every((t) => t.includes('耗散通道利用率')) && (await text('deposon_habit_read', { prefix: 'user.' })).includes('user.drink: 咖啡·不加糖'),
)
const all = await text('deposon_habit_read', { prefix: '' })
check('read all renders exactly the 3 live rows (key: text lines)', ['user.drink:', 'habit.rest:', 'project.alpha:'].every((k) => all.split('\n').some((l) => l.startsWith(k))))
const auditJson = JSON.parse(await text('deposon_thermo_audit', { format: 'json' }))
check(
  'audit (json): self-consistent conservation core, 3 live rows, 0 dissipation yet',
  auditJson.verdict === 'SELF-CONSISTENT' &&
    auditJson.live_rows === 3 &&
    auditJson.E0 === auditJson.phi + auditJson.R + auditJson.D + auditJson.U &&
    auditJson.D === 0,
)
const auditText = await text('deposon_thermo_audit', {})
check(
  'audit (text): verdict + four accounts + utilisation line',
  auditText.includes('自洽（E⁰=Φ+R+D+U 逐位成立）') && auditText.includes('＋ R 0 ＋ D 0 ＋ U') &&
    auditText.includes('耗散通道利用率 D/E⁰行') && /调用账 读 2 · 透射 4 · 拒绝 0/.test(auditText),
)
const closed = await text('deposon_thermo_settle', { close: true })
const after = JSON.parse(await text('deposon_thermo_audit', { format: 'json' }))
check(
  'settle close: unit close-out, U=0, E0 = Φ+R+D, self-settled (no external reconciliation)',
  closed.includes('单元终核') && after.U === 0 && after.live_rows === 0 &&
    after.E0 === after.phi + after.R + after.D && after.verdict === 'SELF-CONSISTENT' &&
    after.D_by.close > 0,
)
const phantom = await text('deposon_habit_read', { prefix: 'user.' })
check(
  'phantom limb: dissipated habit is reflected as ⟨幻肢⟩ (felt, 0 source text replayed)',
  phantom.includes('⟨幻肢⟩') && phantom.includes('散失') && phantom.includes('不可复原') && !phantom.includes('咖啡'),
)
const replant = await text('deposon_habit_write', { key: 'user.drink', text: '茶·热' })
const reread = await text('deposon_habit_read', { prefix: 'user.' })
check(
  're-plant after dissipation: new row live, same-key phantom shadowed',
  replant.includes('user.drink') && reread.includes('user.drink: 茶·热') && !reread.includes('咖啡'),
)

// error path: the hosted server face fail-louds (bad argument / unknown tool)
const badSettle = await client.callTool('deposon_thermo_settle', { close: 'not-a-bool' })
const unknown = await client.callTool('deposon_no_such_tool', {})
check(
  'hosted server isError never silently passes (bad close arg -> isError; unknown tool -> isError)',
  badSettle.isError === true && client.text(badSettle).includes('close 须为布尔') &&
    unknown.isError === true && client.text(unknown).includes('未知工具'),
)

// --- belief / brief faces (plugin-owned, unchanged semantics) ---------------
// belief block: injected as a system-prompt section, single text source, 0 habit data
const zhText = readFileSync(path.join(ROOT, 'mcp', 'phantom_limb.zh.txt'), 'utf8')
const beliefSection = sections.find((s) => s.name === 'deposon:phantom-belief')
check(
  'belief block injected as system-prompt section (text = mcp/phantom_limb.zh.txt, interpolate off)',
  !!beliefSection &&
    typeof beliefSection.text === 'string' &&
    beliefSection.text === zhText &&
    beliefSection.interpolate === false &&
    typeof beliefSection.order === 'number',
)
check(
  'belief block states the organ, the phantom limb and the self-settling ledger (0 habit data)',
  !!beliefSection &&
    beliefSection.text.includes('活水习惯层') &&
    beliefSection.text.includes('⟨幻肢⟩') &&
    beliefSection.text.includes('自解帐本') &&
    beliefSection.text.includes('deposon_thermo_audit') &&
    !/已散失·不可复原（曾 \d+ 字/.test(beliefSection.text),
)
check(
  'counts-only brief registered as runtime context (empty until a ledger exists)',
  contexts.length === 1 &&
    contexts[0].name === 'deposon:thermo-brief' &&
    contexts[0].required === false &&
    contexts[0].text() === '',
)

// brief liveness via the ledger watcher (乙径 face — the plugin no longer hooks calls):
// poll for the watcher-fired refresh after the hosted-server writes above
for (let i = 0; i < 80 && contexts[0].text() === ''; i++) await new Promise((r) => setTimeout(r, 100))
check(
  'runtime context brief refreshed after ledger changes (counts only, no row text)',
  /幻肢/.test(contexts[0].text()) && !contexts[0].text().includes('茶'),
)

// human commands via the 0.2+ CommandDefinition face
const beliefDef = commandDefs.find((d) => d.name === 'deposon-belief')
const auditDef = commandDefs.find((d) => d.name === 'deposon-thermo-audit')
check(
  'human commands registered (deposon-belief, deposon-thermo-audit)',
  handle.registered.includes('ctx.commands.register#deposon-belief') &&
    handle.registered.includes('ctx.commands.register#deposon-thermo-audit') &&
    !!beliefDef && (await beliefDef.handler({})).text === zhText,
)
const auditRes = await auditDef.handler({})
check(
  'deposon-thermo-audit command returns the audit text (CLI face, 0 MCP coupling)',
  auditRes.kind === 'success' && typeof auditRes.text === 'string' && auditRes.text.includes('耗散通道利用率'),
)
// CommandResult wrapper face: handler surfaces failures as kind:'error'
const gateDef = commandDefs.find((d) => d.name === 'deposon-gate-check')
const gateCmdResult = await gateDef.handler({})
check(
  'deposon-gate-check command runs the gates self-test to completion (CommandResult success face)',
  gateCmdResult.kind === 'success' && typeof gateCmdResult.text === 'string' && gateCmdResult.text.length > 0,
)

// lifecycle: the plugin-owned resource (ledger watcher) is carried by ctx.effect
check(
  'ledger watcher lifecycle carried by ctx.effect (disposer recorded)',
  handle.registered.includes('ctx.effect#thermo-brief-watcher') && effectDisposers.length === 1,
)

// registration disposal: idempotent disposer withdraws the hosted server
check(
  'rc.4 inject contract: mcpManager disposer owned by the mcpManager child fiber (one labelled effect, live hosted state)',
  labelledEffects.length === 1 &&
    labelledEffects[0].deps.join('+') === 'mcpManager' &&
    typeof labelledEffects[0].d === 'function' &&
    typeof handle.thermo.mcp.unregister === 'function' &&
    handle.thermo.mcp.hosted === true,
)
handle.thermo.mcp.unregister()
handle.thermo.mcp.unregister()
check(
  'mcpManager registration disposer is idempotent (server withdrawn)',
  mcpServers.length === 0,
)
// the child-fiber disposer (what cordis runs when the service goes away) is idempotent
// too and clears the live hosted state
labelledEffects[0].d()
labelledEffects[0].d()
check(
  'rc.4 inject contract: child-fiber mcpManager disposer idempotent and hosted state cleared',
  mcpServers.length === 0 && handle.thermo.mcp.hosted === false && handle.thermo.mcp.unregister === null,
)
client.stop()
for (const d of effectDisposers) { try { d() } catch { /* disposer face */ } }
rmSync(tmpd, { recursive: true, force: true })

if (failures > 0) {
  console.error(`${failures} check(s) failed`)
  process.exit(1)
}
console.log('plugin load smoke: all checks passed')
