// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Process queries from last to first, so only the newest write to each row or column is counted.

const SIMILAR = [
  { number: 2536, title: "Increment Submatrices by One", relation: "similar_to", pattern: "difference marks applied to a grid" },
  { number: 370, title: "Range Addition", relation: "general_pattern", pattern: "range updates" },
  { number: 1109, title: "Corporate Flight Bookings", relation: "general_pattern", pattern: "update counts across ranges" },
];

const CODE = `def matrix_sum(n, queries):
    rows_done = set()
    cols_done = set()
    total = 0
    for kind, idx, value in reversed(queries):
        if kind == 0:
            if idx not in rows_done:
                total += value * (n - len(cols_done))
                rows_done.add(idx)
        else:
            if idx not in cols_done:
                total += value * (n - len(rows_done))
                cols_done.add(idx)
    return total
`;

export const template = {
  category: "Array",
  pattern: "Process operations from last to first",
  templateName: "reverse-last-write-wins",
  title: "Sum of matrix after queries",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Query types", text: "Add a type only when it writes a different region." },
    { name: "Size", text: "Change n when the matrix is not square." },
    { name: "Order", text: "Process in order when the newest write must not win." },
  ],
  patterns: [
    { name: "Last write wins", text: "Reversing means the first seen write is the newest." },
    { name: "Cells counted once", text: "A row or column covers cells that later queries must not repeat." },
    { name: "Track done sets", text: "Sets remember which lines are already set." },
  ],
};
