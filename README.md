# DiffCI agent-Action test

Throwaway repository for [DiffCI/core#502](https://github.com/DiffCI/core/issues/502): does the DiffCI merge gate run,
and name the agent, on pull requests opened by the Claude Code, Codex and Gemini CLI GitHub Actions?

- `.github/workflows/diffci-merge-gate.yml`: the gate, as written by `diffci init --merge-gate-workflow` (0.3.102).
- `.github/workflows/claude.yml`, `codex.yml`, `gemini.yml`: one small task per agent.

Results are recorded in DiffCI/core#502. Nothing here is a measurement of how often DiffCI is right.
