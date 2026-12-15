# Edge-case data schema (data only, no UI)

Written for: the agents that generate the data, and the people who later connect it to the UI.

Each problem folder gets one file: `src/problems/<Folder>/edgeCaseData.json`. It is data only. No React, no imports.

```json
{
  "schemaVersion": 1,
  "folder": "Problem3732",
  "number": "3732",
  "approaches": [
    { "id": "main", "name": "Sorted extremes at each bound", "isMain": true }
  ],
  "tags": ["Bounds", "Sign", "Zero", "Duplicates"],
  "cases": [
    {
      "id": "req-bound",
      "title": "A bound can be the best choice",
      "origin": "requirements",
      "approach": null,
      "tag": "Bounds",
      "derivationTrace": "Requirement: one value may change, so test both bounds at that position",
      "inputExample": "[-4,6,0]",
      "description": "Original explanation of why this case matters.",
      "testCriteria": "What the solver's answer must show.",
      "patterns": ["bound-substitution", "sorted-extremes"]
    }
  ]
}
```

## Rules

- `origin` is `requirements` (from the problem's constraints) or `strategy` (from the chosen approach).
- For `strategy` cases, `approach` is the approach `id` that the case tests. For `requirements` cases, `approach` is the approach `id` the constraint bears on (for example the only approach in a single-approach folder), or `null` when no approach applies. A requirement case still counts as `requirements` origin.
- Alternatives: every approach in `approaches` may have its own strategy cases. Do not copy the main approach's cases for an alternative unless they really apply.
- `tags` are the filter names. Every case's `tag` must be in `tags`.
- `patterns` is free-form, lowercase, hyphenated. Use the same name for the same idea across problems (for example `sliding-window`, `two-pointers`, `monotonic-stack`, `prefix-sum`, `heap-two-halves`, `greedy-choice`, `binary-search-answer`). Aggregation happens later, so consistency matters more than completeness.
- `inputExample` is a JSON-compatible input string. Write new inputs. Do not copy LeetCode example inputs or statement text (docs/statement-sources/WEBSITE-CONTENT-RULES.md).
- `description` and `testCriteria` are original text.
- Expected outputs are not typed in. If the data needs an expected answer, it comes from the folder's own `algorithm.js`.
- 3 to 6 cases per problem is typical. Use fewer when the problem has few real edge cases; do not pad.

## Work rules for agents

- Read the folder's `meta.js`, `algorithm.js`, and `index.jsx` before writing. Use the solver's real approach names.
- Write one file per folder. If the folder has no solver or is a non-LeetCode basics demo, write the file with `"cases": []` and a note in a top-level `"skipReason"` field.
- Do not run builds, tests, the dev server, or a browser.
- Do not commit. Do not touch files other than your own `edgeCaseData.json` and your status file.
- Log each folder in your status file as `folder | written | skipped (reason)`.
