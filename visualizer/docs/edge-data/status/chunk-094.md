# Edge-case data status: chunk-094

Format: folder | written | skipped (reason)

Problem1871 | written | 4 cases (1 requirements, 3 strategy)
Problem1875 | written | 4 cases (2 requirements, 2 strategy)
Problem1878 | written | 4 cases (2 requirements, 2 strategy)
Problem1879 | written | 4 cases (2 requirements, 2 strategy)
Problem1882 | written | 4 cases (2 requirements, 2 strategy)
Problem1883 | written | 4 cases (2 requirements, 2 strategy)
Problem1869 | skipped | no folder algorithm.js or solver; shared family definition only
Problem1870 | skipped | no folder algorithm.js or solver; shared family definition only
Problem1872 | skipped | no folder algorithm.js or solver; shared family definition only
Problem1873 | skipped | no folder algorithm.js or solver; shared family definition only
Problem1874 | skipped | no folder algorithm.js or solver; shared family definition only
Problem1876 | skipped | no folder algorithm.js or solver; shared family definition only
Problem1877 | skipped | no folder algorithm.js or solver; shared family definition only
Problem1880 | skipped | no folder algorithm.js or solver; shared family definition only
Problem1881 | skipped | no folder algorithm.js or solver; shared family definition only
Problem1884 | skipped | no folder algorithm.js or solver; shared family definition only
Problem1885 | skipped | no folder algorithm.js or solver; shared family definition only
Problem1886 | skipped | no folder algorithm.js or solver; shared family definition only
Problem1887 | skipped | no folder algorithm.js or solver; shared family definition only
Problem1888 | skipped | no folder algorithm.js or solver; shared family definition only

Totals: 6 written, 14 skipped.

Caveats:
- Skips follow the schema rule that expected outputs come from the folder's own algorithm.js. The 14 skipped folders are thin wrappers around shared family definitions with no folder-level solver. If the shared definitions are accepted as the solver, these can be filled in a later pass.
- Written folders 1871, 1879 and 1882 take their solver from shared family definitions (with folder-level wrappers and teaching traces). Their approach names are taken from the folder flow and reasoning text, not a named solver function.
- Problem 1875 is SQL; its inputs use the Employees table with employee_id, name and salary.
- Input examples are JSON strings written for this data. Expected outputs are not typed in.
- Nothing was built, tested or committed. Each JSON file was checked to parse, and case tags and approach references were checked for consistency.
