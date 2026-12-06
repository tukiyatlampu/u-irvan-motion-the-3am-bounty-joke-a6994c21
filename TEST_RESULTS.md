# Test results

Local runs on 2026-12-07 (Node v24.22.1), zero errors:

```sh
$ MAKEFUN_OUTPUT_DIR=/tmp/3am-out1 node main.ts
Wrote 116 characters to /tmp/3am-out1/entry.txt
$ MAKEFUN_OUTPUT_DIR=/tmp/3am-out2 node main.ts
Wrote 116 characters to /tmp/3am-out2/entry.txt
$ cat /tmp/3am-out1/entry.txt
At 3am, my AI agent claimed a $2 bounty for finding my leaked API key. I asked who leaked it. It asked for immunity.
$ sha256sum /tmp/3am-out1/entry.txt /tmp/3am-out2/entry.txt
11038a4a2be24f95772f3e00abca7d2ba2ae08b9e6edee96c4c02d97e203456f  /tmp/3am-out1/entry.txt
11038a4a2be24f95772f3e00abca7d2ba2ae08b9e6edee96c4c02d97e203456f  /tmp/3am-out2/entry.txt
$ stat -c "%a %s" /tmp/3am-out1/entry.txt /tmp/3am-out2/entry.txt
644 116
644 116
$ cmp /tmp/3am-out1/entry.txt /tmp/3am-out2/entry.txt && echo CMP-IDENTICAL
CMP-IDENTICAL
```

- Determinism: two runs byte-identical (same sha256, `cmp` clean).
- Gate (verified from the downloaded kit, `RULES.txt` /
  `competition.yaml`): `/output/entry.txt` must be UTF-8 text of
  1 to 140 characters, not only whitespace. Entry is 116
  characters — inside the gate with margin.
- Single line; no padding, control characters, double spaces, or
  tabs (validated in code before writing; a violation throws).
- Output mode 0644 (world-readable for the grader), written
  atomically via temp file + rename, chmod before rename.
- After a validation revision (3am/$2 anchors + immunity punchline
  must stay last), re-ran both runs: same output, same sha256.
