# Edge-case data status: chunk-198

Folder | Status | Notes
--- | --- | ---
Problem3949 | written (3 cases) | tree DP with signed states
Problem3950 | written (4 cases) |
Problem3951 | written (3 cases) |
Problem3952 | written (3 cases) |
Problem3953 | written (3 cases) |
Problem3954 | written (3 cases) |
Problem3955 | written (3 cases) |
Problem3956 | written (3 cases) |
Problem3957 | written (3 cases) | same solver shape as 3956; cases mirror it
Problem3958 | written (3 cases) | input is plain integer text, not JSON
Problem3959 | written (3 cases) | input is plain integer text, not JSON
Problem3960 | written (4 cases) |
Problem3961 | written (3 cases) |
Problem3962 | written (3 cases) |
Problem3963 | written (3 cases) |
Problem3964 | written (3 cases) |
Problem3965 | written (3 cases) | edges are [parent, child]
Problem3966 | written (3 cases) |
Problem3967 | written (3 cases) |
Problem3968 | written (3 cases) | input is raw move text, not JSON

Written: 20. Skipped: 0.

Caveats:
- No expected outputs were typed; testCriteria describe the required behaviour only.
- Problem3965 solver pseudocode describes a non-leaf finish with "twice the latest minus the earliest"; the case text speaks only of earliest and latest child finish, so the formula should be checked against the solver before relying on it.
- Problem3956 infeasible case relies on the requirement that no valid selection exists; the solver's sentinel output for it has not been checked.
- Nothing was built, tested or run in a browser.
