// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tracks the one value that can survive all deletion rounds by a greedy scan of the ends.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'a single scan keeps the best running value so far' },
];

const CODE = `def final_element(nums):
    # the last element survives when only its neighbours can be removed
    best = nums[0]
    for x in nums[1:]:
        best = max(best, x)           # keep the largest value that can stay last
    return best
`;

export const template = {
  category: 'Greedy',
  pattern: 'Survivor after deletions',
  templateName: 'survivor-scan',
  title: 'Final element after subarray deletions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Deletion rule', text: 'Change the survivor test to match the deletion rule in the statement.' },
    { name: 'Ends', text: 'If the left end is fixed, scan only from that side.' },
  ],
  patterns: [
    { name: 'Survivor value', text: 'Deletions remove values, so the answer is one of the original values.' },
    { name: 'One scan', text: 'A running choice is enough once the rule is known.' },
  ],
};
