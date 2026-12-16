// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the group maximum with ties: rank rows inside each group and keep the top ones.

const SIMILAR = [
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'rank rows within each group and filter by rank' },
];

const CODE = `# Sketch in Python: rows are dicts with a group key and a score.
def top_per_group(rows, key, score, limit=1):
    groups = {}
    for r in rows:
        groups.setdefault(r[key], []).append(r)
    out = []
    for members in groups.values():
        members.sort(key=lambda r: r[score], reverse=True)
        out.extend(members[:limit])            # ties need a dense rank in the real query
    return out
`;

export const template = {
  category: 'SQL',
  pattern: 'Rank within groups',
  templateName: 'group-rank-filter',
  title: 'Class performance',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tie rule', text: 'Use a dense rank instead of a row number when ties should share a rank.' },
    { name: 'Group key', text: 'Partition by the column that defines the group in the question.' },
  ],
  patterns: [
    { name: 'Partitioned rank', text: 'Ranking is done inside each group, not across the whole table.' },
    { name: 'Filter after rank', text: 'Keep only rows whose rank passes the limit.' },
  ],
};
