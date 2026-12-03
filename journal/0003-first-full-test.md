# 0003 - first full test

**When:** 2026-11-29
**Context:** loading and testing the built extension

**Action:** loaded unpacked, clicked Save, nothing happened
**Output:** empty console, typeof fields returned "object", programmatic click rendered 2 rows, manual
click fired the listener but still rendered nothing. document.getElementById("input").value was "".
**Problem:** the three field names in the textarea were the PLACEHOLDER, not content. The box was
empty the whole time, so every Save parsed an empty string and rendered an empty list.
**Fix:** click into the box, type real API names, save
**Decision:** verify .value.length before blaming the handler. Console $ is DevTools querySelector,
not the page helper - use getElementById when testing. Placeholder text should not look like content
**Next:** filter, copy, persistence, clear
