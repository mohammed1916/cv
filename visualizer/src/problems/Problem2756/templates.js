// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Split values into consecutive batches of at most k items and report each batch sum.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'scan in fixed steps' },
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'running sum over a range' },
  { number: 2079, title: 'Watering Plants', relation: 'similar_to', pattern: 'walk in steps with a capacity' },
];

const CODE = `batches = []
for start in range(0, len(values), k):
    batches.append(sum(values[start:start + k]))
return batches
`;

export const template = {
  category: 'Array',
  pattern: 'Consecutive batches with running sums',
  templateName: 'chunk-sums',
  title: 'Query Batching',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Batch size', text: 'Change k to change how many items share a batch.' },
    { name: 'Last batch', text: 'The final batch can be shorter.' },
    { name: 'Empty input', text: 'No values give no batches.' },
  ],
  patterns: [
    { name: 'Fixed chunks', text: 'Walk the list in steps of k.' },
    { name: 'Partial batch', text: 'The last slice is allowed to be short.' },
    { name: 'Sum per slice', text: 'Each batch reports one total.' },
  ],
};
