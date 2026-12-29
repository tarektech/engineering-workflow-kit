/**
 * npm `prepare`: add a git pre-push hook if there is none.
 * Never replaces, edits or deletes a hook, and never fails the install.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Hooks are shared by all branches, so a branch without the script must still push.
const HOOK = `#!/bin/sh
# Added by scripts/install-git-hooks.mjs (version bump check).
[ -f scripts/pre-push-version.mjs ] || exit 0
exec node scripts/pre-push-version.mjs
`;

if (process.env.CI || process.env.VERCEL || !existsSync(".git")) {
  process.exit(0);
}

try {
  // Imported here so that a missing or outdated copy warns instead of failing `npm install`.
  const { git } = await import("./classify-release.mjs");
  const hook = join(git("rev-parse", "--git-path", "hooks"), "pre-push");
  let customPath = "";
  try {
    customPath = git("config", "core.hooksPath");
  } catch {
    // not set
  }
  if (existsSync(hook) && readFileSync(hook, "utf8").includes("pre-push-version.mjs")) {
    // already calls the check
  } else if (customPath || existsSync(hook)) {
    console.log(
      "pre-push hook not installed: hooks are already managed here. To enable it, call `node scripts/pre-push-version.mjs` from your pre-push hook.",
    );
  } else {
    mkdirSync(dirname(hook), { recursive: true });
    writeFileSync(hook, HOOK, { mode: 0o755, flag: "wx" });
    console.log("pre-push hook installed.");
  }
} catch (error) {
  console.warn(`warn: could not install the pre-push hook: ${error.message}`);
}
