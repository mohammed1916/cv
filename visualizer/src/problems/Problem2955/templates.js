// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def same_end_counts(s, queries):
    letters = sorted(set(s))
    prefix = {ch: [0] for ch in letters}
    for ch in s:
        for c in letters:
            prefix[c].append(prefix[c][-1] + (1 if ch == c else 0))
    answers = []
    for l, r in queries:
        answer = 0
        for c in letters:
            count = prefix[c][r + 1] - prefix[c][l]
            answer += count * (count - 1) // 2   # pairs of equal letters inside the range
        answers.append(answer)
    return answers
`;

export const template = {
  category: 'Strings',
  pattern: 'Prefix counts per letter',
  templateName: 'prefix-letter-pairs',
  title: 'Count matching letter pairs inside query ranges',
  similarProblems: [
    { number: 1177, title: "Can Make Palindrome from Substring", relation: "similar_to", pattern: "prefix counts per letter answer range queries" },
    { number: 2559, title: "Count Vowel Strings in Ranges", relation: "similar_to", pattern: "prefix counts for range queries" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Alphabet", text: "Use an array of prefix counts when the alphabet is small and fixed." },
    { name: "Pair rule", text: "Change the pair formula to match the condition on the two ends." },
    { name: "Many queries", text: "Precomputation makes each query cost the alphabet size, not the range length." },
  ],
  patterns: [
    { name: "Subtract prefixes", text: "A range count is the difference of two prefix counts." },
    { name: "Pairs from a count", text: "A count of k equal letters gives k times k minus one over two pairs." },
    { name: "Build once", text: "The prefixes are built in one pass before answering queries." },
  ],
};
