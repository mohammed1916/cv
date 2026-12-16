// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a single scan that keeps a running selected value and counts each change.

const SIMILAR = [
  { number: 153, title: 'Find Minimum in Rotated Sorted Array', relation: 'similar_to', pattern: 'track the smallest value seen so far' },
  { number: 414, title: 'Third Maximum Number', relation: 'similar_to', pattern: 'keep a running best and update it in one pass' },
];

const CODE = `def count_replacements(ranks):
    selected = ranks[0]
    count = 0
    for rank in ranks[1:]:
        if rank < selected:              # a strictly better rank replaces the selection
            selected = rank
            count += 1
    return count
`;

export const template = {
  category: 'Arrays',
  pattern: 'Running best with a counter',
  templateName: 'running-best-count',
  title: 'Number of student replacements',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Replace on tie', text: 'Use less than or equal when a tie should also replace the selection.' },
    { name: 'Track position', text: 'Store the index of the selected value too, when the answer needs it.' },
  ],
  patterns: [
    { name: 'One pass', text: 'Only the current selection matters, so no other values need storing.' },
    { name: 'Strict comparison', text: 'A strict test counts changes only when the value really improves.' },
  ],
};
