<!-- diffci:managed:start -->
# DiffCI Agent Instructions

Use DiffCI as the default CI/CD validation lens before proposing, committing, or opening pull requests.

Default command:

```bash
npm run diffci:verify
```

Use it instead of choosing test files yourself and instead of re-running the full suite:

- Run it once after each change and before every commit. Do not pick individual test files to run instead; a hand-picked set misses tests that depend on your change through imports, fixtures and scripts.
- Do not run the full test suite to be safe. DiffCI already falls back to the full suite when it cannot prove a smaller set is enough, and says why in `reason`.
- When the MCP server is available, `diffci_select_tests` returns the one exact `command` to run; run that command as given.

Before a commit, verify what you will commit. Stage your own files by path (`git add -- <your files>`), then run:

```bash
npm run diffci:verify:staged
```

It verifies HEAD plus the staged files only, in a temporary worktree, so other uncommitted work in this checkout (another agent session's, for example) can neither fail nor pass your commit; the receipt lists those files under `scoped.excluded_dirty_paths`. `diffci verify --paths <file...>` does the same for named files without staging them; pair it with `git commit -- <file...>`. With MCP: `diffci_select_tests` with `scope: "staged"` (or `scope: "paths"` and `paths`) returns the one command to run, and `diffci_run_affected_tests` with the same `scope` runs it.

What this does:

- snapshots staged, unstaged, and non-ignored untracked changes;
- selects and runs the minimum executable test verification, broadening to the full test command when uncertain;
- exits zero only when the exact snapshot passes and its files remain unchanged during verification;
- emits a versioned machine-readable receipt and uploads no code, paths or reports by default; runs are counted with the repository name (`DO_NOT_TRACK=1` stops it).

New files the run writes are listed in the receipt (snapshot.written_during_verification) and do not block it;
consider adding them to .gitignore. If verification changes existing files, review those changes and rerun DiffCI
so the new snapshot is verified.
If the repository has the DiffCI pre-push hook (`diffci init` installs it), a push verifies the pushed commits again; do not bypass it with `--no-verify` unless the user asks.
Use `observe --no-send` when analysis without test execution is needed.

Do not propose, commit, push, or deploy when `safe_to_continue` is false. If DiffCI is blocked, run the repository's normal required verification and report the blocker; required project CI remains authoritative.
<!-- diffci:managed:end -->
