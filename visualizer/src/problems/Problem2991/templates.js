// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the grouped top list: total each group, then keep the highest few in order.

const SIMILAR = [
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'rank rows within each group and keep the top few' },
];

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
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tie break', text: 'Add a second sort key so ties order in the way the question asks.' },
    { name: 'Limit', text: 'Change the number of rows kept at the end.' },
  ],
  patterns: [
    { name: 'Sum first', text: 'Total each group before ranking it.' },
    { name: 'Sorted top k', text: 'A sort with a stable tie key gives a deterministic top list.' },
  ],
};
