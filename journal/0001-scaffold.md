# 0001 - scaffold

**When:** 2026-11-29
**Context:** project created under projects/, workspace journal at projects/journal

**Action:** New-Item for journal, extension, listing\privacy; copied TEMPLATE.md
**Output:** four folders present, workspace trusted in VS Code
**Problem:** two writes failed by running from C:\Users\dcadw - .\journal resolved to a folder that
does not exist
**Fix:** absolute paths in $p
**Decision:** two journals split by subject. Nothing logs inside extension/ so the zip stays clean.
Use $p or cd first; never trust cwd
**Next:** manifest.json
