// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `from collections import Counter

def max_palindromes(words):
    letters = Counter()
    for w in words:
        letters.update(w)
    pairs = sum(v // 2 for v in letters.values())   # pairs usable in any palindrome
    odd_centres = sum(v % 2 for v in letters.values())
    count = 0
    for length in sorted(len(w) for w in words):    # shortest words need fewest pairs
        need = length // 2
        if need <= pairs:
            pairs -= need
            count += 1
    return count
`;

export const template = {
  category: 'Greedy',
  pattern: 'Pair characters by count',
  templateName: 'character-pair-greedy',
  title: 'Maximum palindromes after operations',
  similarProblems: [
    { number: 409, title: 'Longest Palindrome', relation: 'similar_to', pattern: 'pair equal letters and spend one odd letter in the middle' },
    { number: 1400, title: 'Construct K Palindrome Strings', relation: 'similar_to', pattern: 'letter counts decide how many palindromes fit' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'No swaps across words', text: 'If letters stay in their word, check each word on its own letter counts.' },
    { name: 'Odd centers', text: 'Each odd-length word needs one single letter; count how many centers exist.' },
  ],
  patterns: [
    { name: 'Pool the letters', text: 'Swaps let any letter move, so only totals matter.' },
    { name: 'Shortest first', text: 'Fill the shortest words first to complete the most palindromes.' },
  ],
};
