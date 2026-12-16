// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a prefix and suffix cost: each cut between equal neighbours is free, otherwise it costs the cheaper side.

const SIMILAR = [
  { number: 1578, title: 'Minimum Time to Make Rope Colorful', relation: 'similar_to', pattern: 'sum the cheaper cost in each run of equal neighbours' },
  { number: 1024, title: 'Video Stitching', relation: 'similar_to', pattern: 'cover a line with the cheapest choice at each boundary' },
];

const CODE = `def minimum_cost(s):
    total = 0
    for i in range(1, len(s)):
        if s[i] != s[i - 1]:
            # flipping the prefix or the suffix at this boundary costs the smaller index
            total += min(i, len(s) - i)
    return total
`;

export const template = {
  category: 'Greedy',
  pattern: 'Cost at each boundary',
  templateName: 'boundary-cheapest-side',
  title: 'Minimum cost to make all characters equal',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Flip cost', text: 'Change the cost of flipping a prefix or suffix.' },
    { name: 'Alphabet', text: 'Work with more than two characters by checking each boundary against the target.' },
  ],
  patterns: [
    { name: 'Boundary cost', text: 'Each change between neighbours is paid once, at its cheaper side.' },
    { name: 'Independent boundaries', text: 'Boundaries do not interact, so their costs add up.' },
  ],
};
