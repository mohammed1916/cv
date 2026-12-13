// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the expand-around-centre method: every centre (one character or a gap) grows outward while the two ends match.

const SIMILAR = [
  { number: 5, title: 'Longest Palindromic Substring', relation: 'variation_of', pattern: 'expand around each centre, but keep only the longest palindrome instead of counting all of them' },
  { number: 409, title: 'Longest Palindrome', relation: 'similar_to', pattern: 'count character frequencies and pair them up to build the longest palindrome from the letters' },
  { number: 131, title: 'Palindrome Partitioning', relation: 'similar_to', pattern: 'test whether each substring is a palindrome, then split the string into palindromic pieces' },
];

const CODE = `def count_substrings(s):
    count = 0
    for center in range(len(s)):
        # Odd-length palindromes: the centre is a single character.
        left, right = center, center
        while left >= 0 and right < len(s) and s[left] == s[right]:
            count += 1
            left -= 1
            right += 1
        # Even-length palindromes: the centre sits between two characters.
        left, right = center, center + 1
        while left >= 0 and right < len(s) and s[left] == s[right]:
            count += 1
            left -= 1
            right += 1
    return count
`;

export const template = {
  category: 'String',
  pattern: 'Expand around every centre',
  templateName: 'expand-around-centre',
  title: 'Palindromic substrings',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count or keep the best', text: 'To count every palindrome, add one at each successful expansion. To find the longest, track the widest span instead of incrementing a counter.' },
    { name: 'Centre handling', text: 'Odd palindromes start from one character and even palindromes start from a gap. Dropping either loop misses half of the palindromes.' },
    { name: 'Extra constraint', text: 'If only palindromes of a minimum length or a specific character set count, add that test inside the expansion before incrementing.' },
  ],
  patterns: [
    { name: 'Grow from the middle', text: 'A palindrome is symmetric around its centre, so growing outward from each centre visits every palindrome exactly once.' },
    { name: 'Stop at the first mismatch', text: 'If the outer pair differs, no wider palindrome can share this centre, so the expansion for that centre ends.' },
    { name: 'Two centres per position', text: 'Covering both odd and even centres gives 2n − 1 starting points, which keeps the total work quadratic in the worst case.' },
  ],
};
