#!/usr/bin/env node
// npm prepack guard: strip Python bytecode caches before the package tarball
// is built. 2026-12-18 plugin-line broken-chain closeout (alice seat).
//
// Root cause face recorded in CHANGELOG §0.1.0-preview.16 closeout errata:
// the 0.1.0-preview.16 npm release (2026-12-17 23:05 +08:00) swept 33
// __pycache__/*.pyc files from the publish-time working tree into the
// published tarball (registry shasum 513a2c7b15c7353ef1aa7627c61b6d18a6e8fb7f,
// 116 files) while this repo's source tree packs to 83 files. Diagnostics
// verified on npm 11.19.0 / node v24.21.0 before this fix:
//   1. .npmignore / .gitignore patterns are NOT applied to the package.json
//      "files" whitelist walk (mechanically verified: planted pyc still packed
//      with an .npmignore present) — so ignore-files are not a viable guard;
//   2. this prepack guard IS effective on the npm pack path (mechanically
//      verified: with two pyc caches planted, the packed output carries 0
//      real .pyc);
//   3. belt-and-suspenders: after any future pack, verify the tarball carries
//      no bytecode — `tar -tzf <tgz> | grep -c '\.pyc$'` must be 0 (the
//      registered pre-publish verification face, CHANGELOG closeout errata).
// Deletion is limited to __pycache__ directories and *.pyc files — caches are
// regenerable build artifacts; source files are never touched.
const fs = require('fs');
const path = require('path');

const ROOTS = ['plugin', 'gates', 'mcp', 'harness', 'scripts', 'frozen', 'mocks', 'tests', 'docs'];
let removed = 0;

function strip(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '__pycache__') {
        fs.rmSync(full, { recursive: true, force: true });
        removed++;
      } else {
        strip(full);
      }
    } else if (entry.isFile() && entry.name.endsWith('.pyc')) {
      fs.rmSync(full, { force: true });
      removed++;
    }
  }
}

ROOTS.forEach(strip);
if (removed > 0) {
  // stderr, not stdout: foreground prepack children inherit npm's stdio, and `npm pack --json
  // > file` captures that same stdout (CI packaging sanity step) — a stdout summary line
  // pollutes the JSON (队426 CI(main) root cause, alice seat 2026-12-25)
  console.error(`prepack strip: removed ${removed} __pycache__/*.pyc entr${removed === 1 ? 'y' : 'ies'}`);
}
