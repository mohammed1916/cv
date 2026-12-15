# Chunk 092 edge-case data status

Folder | Result | Reason
--- | --- | ---
Problem1829 | skipped | No solver module in folder (index.jsx stub and storyGuide.json only)
Problem1830 | written | 5 cases (approach main)
Problem1831 | written | 5 cases (approach main, SQL walkthrough, table-shaped inputs)
Problem1832 | skipped | No solver module in folder
Problem1833 | skipped | No solver module in folder
Problem1834 | written | 5 cases (approach main; solver is solve() in learningSteps.js)
Problem1835 | skipped | No solver module in folder
Problem1836 | written | 5 cases (approach main)
Problem1837 | skipped | No solver module in folder
Problem1838 | skipped | No solver module in folder
Problem1839 | skipped | No solver module in folder
Problem1840 | written | 5 cases (approach main)
Problem1841 | written | 4 cases (approach main, SQL walkthrough, table-shaped inputs)
Problem1842 | written | 5 cases (approach main)
Problem1843 | written | 5 cases (approach main, SQL walkthrough, table-shaped inputs)
Problem1844 | skipped | No solver module in folder
Problem1845 | skipped | No solver module in folder
Problem1846 | skipped | No solver module in folder
Problem1847 | written | 5 cases (approach main)
Problem1848 | skipped | No solver module in folder

Written: 9. Skipped: 11.

Caveats:
- Skipped folders follow the schema rule (no solver, cases []). Their statements are not needed for this data, but they will need a solver before cases can carry expected outputs.
- SQL folders (1831, 1841, 1843) have no JS solver, so their inputs are table-shaped JSON and no outputs are typed.
- Inputs were checked against each folder's parseInput shape by reading source only. No tests, builds, or browser runs.
