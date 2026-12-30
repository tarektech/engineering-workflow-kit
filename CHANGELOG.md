# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed
- README: added the skills.sh link and installs badge for `discoverui-resource-finder`, and moved the other two from `tarektech/ai-workflow-kit` to `tarektech/engineering-workflow-kit`, where skills.sh now keeps the counts.

## [0.3.0] - 2026-12-30

### Added
- `discoverui-resource-finder` skill: finds, scores and recommends UI resources (component libraries, templates, icons, animations and more) from the DiscoverUI directory. Needs the DiscoverUI MCP server, `https://discoverui.app/api/mcp`.

## [0.2.0] - 2026-12-29

### Added
- README: installs badge, and how to update or pin the skill.
- `install.sh` supports several skills: `--skill` installs every skill in `skills/`, `--skill=NAME[,NAME...]` installs only those, and `--list` shows what is available. README documents picking skills with `npx skills add --skill`.
- `setup-version-bump` skill: adds semver bump enforcement to a Node project: version scripts (`version:show`, `version:bump`, `version:check`), a pre-push hook, a `version-check` GitHub Actions gate and agent rules. Its copier never overwrites and leaves `package.json` to the agent, with your approval.

### Changed
- README: reorganized around the kit's skills: one Install section for every skill, then one section per skill, with an installs badge for each.
- Repository renamed from `tarektech/ai-workflow-kit` to `tarektech/engineering-workflow-kit`. Links, the release badge and install commands in `README.md`, `CONTRIBUTING.md` and `install.sh` use the new name. GitHub redirects the old one.

### Fixed
- README: the installs badges and their skills.sh links point at `tarektech/ai-workflow-kit` again, where skills.sh keeps the install counts. Under the new name they showed "not found".

### Security
- `setup-version-bump`: fixed command injection through `VERSION_BASE_REF` in `version:check`, `version:show`, `version:bump` and the pre-push hook. The scripts run git without a shell and reject refs that git could read as an option, URL or refspec.
  - **Already set up? Update your copies**: the copier never overwrites. Replace `classify-release.mjs`, `check-version-bump.mjs`, `version-show.mjs`, `bump-version.mjs` and `pre-push-version.mjs` in `scripts/` together, then re-apply your customizations (base ref, releasable paths, stack rules).
  - Behavior change: an invalid ref now exits 1 locally instead of skipping, also with `SKIP_VERSION_CHECK=1`. A valid but missing ref still skips locally and fails in CI. Ref names with characters outside `A-Z a-z 0-9 _ . / @ + # ~ ^ -` are now rejected.
- `setup-version-bump`: the pre-push hook no longer uses `simple-git-hooks`, which deleted every hook missing from its config on each `npm install`. `install-git-hooks.mjs` adds a `pre-push` hook only when there is none, never changes an existing one, and the hook lets branches without the script push. The skill asks whether you want the hook at all.
  - **Already set up? You keep the hook-deleting behavior** until you replace `scripts/install-git-hooks.mjs` (with the scripts listed above) and remove the `simple-git-hooks` block and dev dependency. If that block holds other hooks or commands, keep both and run `simple-git-hooks` from `prepare` yourself: the old script did it for you. The installed hook keeps working.
- `setup-version-bump`: release-type reasons give counts instead of commit subjects and file paths, so text from the repo no longer reaches agents through them. The suggested level is unchanged. Already set up? Replace `scripts/classify-release.mjs` and re-apply your customizations.

## [0.1.1] - 2026-12-16

### Added
- Release workflow: pushing a `vX.Y.Z` tag runs the checks and publishes a GitHub release with that version's notes from this changelog.
- README: install the `setup-ai-workflow` skill with `npx skills add tarektech/ai-workflow-kit`.

## [0.1.0] - 2026-10-28

### Added
- `setup-ai-workflow` skill: detects a new or existing project, installs the templates, fills in `docs/` and `AGENTS.md`, verifies, and reports.
- Templates for the four stages: `docs/` (Planning), `AGENTS.md` and `.agents/skills/` (Rules + Skills), the five task skills `plan-task`, `groom-task`, `implement-task`, `code-review-task` and `finalize-task` (Daily Work), and `docs/review-checklist.md` (Own It).
- `CLAUDE.md` that imports `AGENTS.md`, and a `.claude/skills` symlink to `.agents/skills`, with a copy fallback when symlinks are unavailable.
- Command table in `AGENTS.md` as a fallback for tools that do not discover skills.
- Root `install.sh`: installs the templates into a project, or the skill for your user (`--skill`, `--skill-dir`, `--link`), and works when piped from `curl`. It never overwrites existing files.
- Smoke tests (`tests/smoke.sh`) and CI with ShellCheck on Linux and macOS.

### Fixed
- The template installer no longer joins its first `.gitignore` entry onto the last line when the existing `.gitignore` has no trailing newline.

[Unreleased]: https://github.com/tarektech/engineering-workflow-kit/compare/v0.3.0...HEAD
[0.3.0]: https://github.com/tarektech/engineering-workflow-kit/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/tarektech/engineering-workflow-kit/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/tarektech/engineering-workflow-kit/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/tarektech/engineering-workflow-kit/releases/tag/v0.1.0
