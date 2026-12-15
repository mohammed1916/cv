# Edge-case data status: chunk-080

Folder | Status | Notes
--- | --- | ---
Problem1589 | written | 4 cases, approach main
Problem1590 | written | 4 cases, approach main
Problem1591 | written | 4 cases, approach main
Problem1592 | written | 4 cases; inputExample is raw text (parser takes the string directly, not JSON)
Problem1593 | written | 4 cases, approach main
Problem1594 | written | 4 cases, approach main
Problem1595 | written | 4 cases, approach main
Problem1596 | written | 3 cases; SQL-backed, approach main
Problem1597 | written | 4 cases; inputExample is a JSON string literal of the expression
Problem1598 | written | 4 cases, approach main
Problem1599 | written | 4 cases, approach main
Problem1600 | written | 4 cases, approach main
Problem1601 | written | 4 cases, approach main
Problem1602 | written | 4 cases, approach main
Problem1603 | written | 4 cases, approach main
Problem1604 | written | 4 cases, approach main
Problem1605 | written | 4 cases, approach main
Problem1606 | written | 5 cases; two approaches (bisect main, virtual)
Problem1607 | written | 4 cases; SQL-backed, approach main
Problem1608 | written | 4 cases, approach main

Totals: 20 written, 0 skipped.

Caveats:
- Inputs were checked against each folder's parseInput by reading the source only. They were not run through the parsers.
- Expected outputs are not typed in, per the schema. Test criteria describe what the solver must show.
- Problems 1596 and 1607 use a JSON object with lists for the SQL table rows. Column names follow the parser's checks.
- Problem 1606 load values are 1 to 20 and arrival times are strictly increasing, per its parser.
