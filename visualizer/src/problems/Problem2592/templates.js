// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy match on sorted values: scan the sorted list and let each value beat the smallest one still unmatched.

const SIMILAR = [
  { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'sort both lists, then match the smallest that is enough' },
  { number: 881, title: 'Boats to Save People', relation: 'similar_to', pattern: 'two-pointer match after sorting' },
];

const CODE = `def max_greatness(nums):
    base = sorted(nums)
    beaten = 0                       # how many smaller values have been matched
    for candidate in base:
        if base[beaten] < candidate: # the smallest unmatched value is beaten
            beaten += 1
    return beaten
`;

export const template = {
  category: 'Greedy',
  pattern: 'Sorted greedy match',
  templateName: 'sorted-greedy-match',
  title: 'Rearrange so that as many values as possible beat the original',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Matching rule', text: 'Change the comparison if the match needs equal or larger values.' },
    { name: 'Two lists', text: 'Use two sorted lists and a pointer on each for the assignment version.' },
    { name: 'Duplicates', text: 'Equal values never beat each other, so duplicates need no special case.' },
  ],
  patterns: [
    { name: 'Sort the matchable', text: 'Sorting makes the smallest available value the one to try first.' },
    { name: 'Greedy takes the cheapest win', text: 'Using the least value that still wins keeps the larger ones free.' },
    { name: 'Count matches in one pass', text: 'The pointer only moves on a win, so one pass finds all matches.' },
  ],
};
