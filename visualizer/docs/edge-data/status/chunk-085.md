# Chunk 085 status

Format: folder | written | skipped (reason)

Problem1689 | written |
Problem1690 | written |
Problem1691 | written |
Problem1692 | written |
Problem1693 | written |
Problem1694 | written |
Problem1695 | written |
Problem1696 | written |
Problem1697 | written |
Problem1698 | written |
Problem1699 | written |
Problem1700 | written |
Problem1701 | written |
Problem1702 | written |
Problem1703 | written |
Problem1704 | written |
Problem1705 | written |
Problem1706 | written |
Problem1707 | written |
Problem1708 | written |

Totals: 20 written, 0 skipped.

Caveats:
- Problem1689 inputExample values are raw digit strings (the solver's parseInput reads raw text, not JSON). The schema's JSON-compatible rule is met only in the sense that they parse as JSON numbers; the UI should pass them as raw text.
- Problem1699 and Problem1693 are SQL problems with a JS or pandas teaching solver; their cases use the Calls and rows input shapes the solver accepts.
- Every folder has one approach, id "main", taken from the solver's approach. No alternative approaches were added.
- Inputs were checked against each folder's parseInput rules by reading the code. Nothing was run.
- Expected outputs are not typed in, per the schema.
