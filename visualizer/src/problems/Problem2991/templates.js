// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `# Sketch in Python: rows are dicts with a winery name and a score.
def top_three(rows):
    totals = {}
    for r in rows:
        totals[r["winery"]] = totals.get(r["winery"], 0) + r["points"]
    ranked = sorted(totals.items(), key=lambda kv: (-kv[1], kv[0]))
    return ranked[:3]
`;

export const template = {
  category: 'SQL',
  pattern: 'Aggregate then rank',
  templateName: 'aggregate-top-k',
  title: 'Top three wineries',
  similarProblems: [
    { number: 185, title: "Department Top Three Salaries", relation: "similar_to", pattern: "rank within each group" },
    { number: 184, title: "Department Highest Salary", relation: "similar_to", pattern: "group maximum" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Tie break", text: "Add a second sort key so ties order in the way the question asks." },
    { name: "Limit", text: "Change the number of rows kept at the end." },
  ],
  patterns: [
    { name: "Sum first", text: "Total each group before ranking it." },
    { name: "Sorted top k", text: "A sort with a stable tie key gives a deterministic top list." },
    { name: "Rank in group", text: "Use DENSE_RANK() over each winery ordered by score." },
  ],
};
