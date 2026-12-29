<!-- diffci:managed:start -->
# Repository CI/CD Validation

Use DiffCI as the default change-aware CI/CD validation lens:

```bash
npm run diffci:verify
```

DiffCI verify binds selected or conservative full-fallback verification to the current working-tree snapshot. Do not continue when safe_to_continue is false. It uploads no code, paths or reports by default; runs are counted with the repository name (`DO_NOT_TRACK=1` stops it). Required repository checks remain authoritative.
<!-- diffci:managed:end -->
