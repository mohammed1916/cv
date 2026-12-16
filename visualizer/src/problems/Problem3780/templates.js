// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the largest values in each remainder class mod 3 and combines the best choices.

const SIMILAR = [
  { number: 1262, title: 'Greatest Sum Divisible by Three', relation: 'similar_to', pattern: 'group by remainder mod 3 and keep the best candidates per remainder' },
  { number: 1590, title: 'Make Sum Divisible by P', relation: 'similar_to', pattern: 'track remainders to fix a modular sum' },
];

const CODE = `def max_sum_three_divisible(nums):
    groups = {0: [], 1: [], 2: []}
    for x in nums:
        groups[x % 3].append(x)
    for r in groups:
        groups[r].sort(reverse=True)
        groups[r] = groups[r][:3]     # only the top three can matter in each class
    best = 0
    for a in groups[0]:
        for b in groups[1]:
            for c in groups[2]:
                if (a + b + c) % 3 == 0:
                    best = max(best, a + b + c)
    return best
`;

export const template = {
  category: 'Modular Arithmetic',
  pattern: 'Remainder classes',
  templateName: 'remainder-class-top',
  title: 'Maximum sum of three numbers divisible by three',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count of picks', text: 'Change the number of picks and the remainder combinations to match the statement.' },
    { name: 'Divisor', text: 'For another divisor, keep the top values of each remainder class up to the pick count.' },
  ],
  patterns: [
    { name: 'Remainder groups', text: 'Each number belongs to one residue class, which keeps the search small.' },
    { name: 'Top candidates', text: 'Only the largest few of each class can appear in the best combination.' },
  ],
};
