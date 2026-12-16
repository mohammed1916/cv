// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Take the first word of each run of equal groups; the number of runs is the longest unequal-adjacent subsequence.

const SIMILAR = [
  { number: 2901, title: 'Longest Unequal Adjacent Groups Subsequence II', relation: 'variation_of', pattern: 'a chain where each step changes group' },
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'longest chain with a rule between neighbours' },
  { number: 2707, title: 'Extra Characters in a String', relation: 'similar_to', pattern: 'dynamic programming over a sequence' },
];

const CODE = `answer = [words[0]]
for i in range(1, len(words)):
    if groups[i] != groups[i - 1]:
        answer.append(words[i])        # start of a new run of groups
return answer
`;

export const template = {
  category: 'Greedy',
  pattern: 'First word of each run',
  templateName: 'first-of-each-run',
  title: 'Longest Unequal Adjacent Groups Subsequence I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Group rule', text: 'Each step must change the group value.' },
    { name: 'One word', text: 'A single word is its own answer.' },
    { name: 'Runs', text: 'Only the first word of each run is needed.' },
  ],
  patterns: [
    { name: 'Run starts', text: 'The first word of each run is a valid pick.' },
    { name: 'Greedy count', text: 'Picking one per run gives the longest chain.' },
    { name: 'Scan once', text: 'One pass sees every boundary.' },
  ],
};
