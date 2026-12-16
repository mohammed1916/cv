// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the capped-copies scan: keep a value only while its count is below the cap.

const SIMILAR = [
  { number: 80, title: 'Remove Duplicates from Sorted Array II', relation: 'variation_of', pattern: 'keep at most two copies while scanning' },
  { number: 26, title: 'Remove Duplicates from Sorted Array', relation: 'similar_to', pattern: 'keep the first copy of each value' },
];

const CODE = `def limit_occurrences(nums, k):
    answer = []
    seen = {}
    for x in nums:
        count = seen.get(x, 0)
        if count < k:
            answer.append(x)
            seen[x] = count + 1
    return answer
`;

export const template = {
  category: 'Arrays',
  pattern: 'Keep up to k copies',
  templateName: 'capped-copies-scan',
  title: 'Limit occurrences in a sorted array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cap value', text: 'Change k to the maximum number of copies allowed.' },
    { name: 'In place', text: 'Write kept values to a write index when the output must reuse the input.' },
    { name: 'Sorted input', text: 'With sorted input, compare with the last kept value instead of a map.' },
  ],
  patterns: [
    { name: 'Running count', text: 'A counter per value decides whether to keep the next copy.' },
    { name: 'Single pass', text: 'One scan keeps the work linear.' },
    { name: 'Order kept', text: 'The output keeps the original order of the kept values.' },
  ],
};
