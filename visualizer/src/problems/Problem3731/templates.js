// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template marks the values that appear, then returns each value in the range that is not marked.

const SIMILAR = [
  { number: 448, title: 'Find All Numbers Disappeared in an Array', relation: 'variation_of', pattern: 'mark seen values, then report the gaps' },
  { number: 268, title: 'Missing Number', relation: 'similar_to', pattern: 'find the value absent from an expected range' },
];

const CODE = `def find_missing(nums, low, high):
    present = set(nums)                  # values that appear
    return [v for v in range(low, high + 1) if v not in present]
`;

export const template = {
  category: 'Arrays',
  pattern: 'Set of seen values, then the gaps',
  templateName: 'seen-set-gaps',
  title: 'Find missing elements',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Range', text: 'Change the low and high bounds when the expected range differs.' },
    { name: 'Repeats', text: 'Keep a count instead of a set when repeated values matter.' },
  ],
  patterns: [
    { name: 'Membership test', text: 'A set answers each membership question in constant time.' },
    { name: 'Report the gaps', text: 'The output is the expected values that were not seen.' },
  ],
};
