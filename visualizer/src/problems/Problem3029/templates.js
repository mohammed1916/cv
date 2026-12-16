// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def min_time_to_revert(word, k):
    n = len(word)
    t = 1
    while True:
        if t * k >= n:
            return t                     # removing enough letters empties the word
        if word[t * k:] == word[:n - t * k]:
            return t                     # the remaining suffix matches the start
        t += 1
`;

export const template = {
  category: 'Strings',
  pattern: 'Smallest shift that matches',
  templateName: 'smallest-shift-match',
  title: 'Fewest steps to return a word to its start',
  similarProblems: [
    { number: 459, title: 'Repeated Substring Pattern', relation: 'similar_to', pattern: 'a string equals a shifted copy of itself' },
    { number: 3031, title: 'Minimum Time to Revert Word to Initial State II', relation: 'variation_of', pattern: 'same rule on long input, solved with a prefix function' },
    { number: 1392, title: 'Longest Happy Prefix', relation: 'similar_to', pattern: 'a prefix that also appears as a suffix' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Long words', text: 'For long inputs use a Z-array so each shift is checked in constant time.' },
    { name: 'Different step size', text: 'Changing k only changes which shift offsets are tried.' },
  ],
  patterns: [
    { name: 'Try each second', text: 'At second t the first t*k letters are gone; the rest must match the front of the word.' },
    { name: 'Safe upper bound', text: 'After enough seconds the whole word is replaced, so the loop always stops.' },
  ],
};
