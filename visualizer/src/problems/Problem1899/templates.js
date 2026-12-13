// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy running-maximum method: discard any candidate that exceeds the target
// in some coordinate, merge the rest with coordinatewise maxima, then compare the result with the target.

const SIMILAR = [
  { number: 55, title: 'Jump Game', relation: 'variation_of', pattern: 'a running maximum decides feasibility without trying every choice' },
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'a single left-to-right pass keeps the best running value so far' },
  { number: 134, title: 'Gas Station', relation: 'similar_to', pattern: 'a greedy running total decides whether a full cycle is reachable' },
];

const CODE = `def can_form_target(triplets, target):
    best = [0, 0, 0]
    for triplet in triplets:
        # A triplet with any coordinate above the target can never be used.
        if any(value > goal for value, goal in zip(triplet, target)):
            continue
        # Merging takes the larger value in each coordinate.
        best = [max(low, value) for low, value in zip(best, triplet)]
    return best == list(target)
`;

export const template = {
  category: 'Greedy',
  pattern: 'Running coordinatewise maximum over usable items',
  templateName: 'greedy-running-maximum',
  title: 'Merge triplets to form target triplet',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Dimension count', text: 'Use more or fewer coordinates; the filter and the maximum are applied to each coordinate in the same loop.' },
    { name: 'Merge operation', text: 'Replace the maximum with a minimum, sum, or other monotone combination, and the feasibility test changes with it.' },
    { name: 'Target check', text: 'Compare the merged result with the target exactly, or only require that each coordinate reaches a threshold.' },
  ],
  patterns: [
    { name: 'Discard before merging', text: 'A candidate that overshoots any coordinate can never contribute, so filtering it first keeps the maximum valid.' },
    { name: 'Maximum never overshoots', text: 'After filtering, every kept value is at most the target, so the merged maximum can only match the target or fall short.' },
    { name: 'One pass, constant state', text: 'Only the running triplet is stored, so the whole decision takes a single scan with constant extra space.' },
  ],
};
