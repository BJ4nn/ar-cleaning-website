#!/usr/bin/env node

/**
 * Executes the real Next.js CLI entrypoint directly instead of relying on the
 * generated `node_modules/.bin` shims (which can lose their symlink metadata
 * when the project is zipped or copied to restricted filesystems).
 */
const { spawn } = require("node:child_process");

const nextBin = require.resolve("next/dist/bin/next");
const args = process.argv.slice(2);

const child = spawn(process.execPath, [nextBin, ...args], {
  stdio: "inherit",
});

child.on("close", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 0);
});
