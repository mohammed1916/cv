# Edge-case data status: chunk-161

Folder | Status
--- | ---
Problem3209 | written
Problem3210 | written
Problem3211 | written
Problem3212 | written
Problem3213 | written
Problem3214 | written
Problem3215 | written
Problem3216 | written
Problem3217 | written
Problem3218 | written
Problem3219 | written
Problem3220 | written
Problem3221 | written
Problem3222 | written
Problem3223 | written
Problem3224 | written
Problem3225 | written
Problem3226 | written
Problem3227 | written
Problem3228 | written

Skipped: none.

Caveats:
- Problem3214: the solver divides by the prior-year total without a zero guard; no case uses a zero prior total, so this is untested by the data.
- Problems 3209 to 3228 were validated by parsing each inputExample with the folder's parseInput and running buildTrace (no outputs typed, no UI, tests or builds run).
- Problems 3214 and 3220 are SQL teaching models; their inputs use the table keys the solver expects.
