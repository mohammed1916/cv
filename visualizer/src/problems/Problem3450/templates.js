// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a SQL-style aggregation: remove duplicate pairs, count per group, take the maximum.

const SIMILAR = [
  { number: 1068, title: 'Product Sales Analysis I', relation: 'similar_to', pattern: 'group rows and aggregate per key' },
  { number: 182, title: 'Duplicate Emails', relation: 'similar_to', pattern: 'group by a value and count rows per group' },
];

const CODE = `def max_students_on_one_bench(rows):
    # rows: (bench_id, student_id); a repeated pair counts once
    pairs = set(rows)
    per_bench = {}
    for bench, _student in pairs:
        per_bench[bench] = per_bench.get(bench, 0) + 1
    return max(per_bench.values(), default=0)
`;

export const template = {
  category: 'Database',
  pattern: 'Distinct count per group, then maximum',
  templateName: 'distinct-group-max',
  title: 'Largest distinct count per group',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Distinct key', text: 'Change the set key to deduplicate on a different pair of columns.' },
    { name: 'Aggregate', text: 'Replace the maximum with a minimum or total when the output changes.' },
    { name: 'Empty input', text: 'Set the default value to match the required result for no rows.' },
  ],
  patterns: [
    { name: 'Deduplicate first', text: 'A set of pairs removes repeats before any count is taken.' },
    { name: 'Count then reduce', text: 'Counts per group are reduced to one answer at the end.' },
  ],
};
