// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template walks two pointers inward, counts mismatched outer pairs, and accepts when there are at most two.

const SIMILAR = [
  { number: 125, title: 'Valid Palindrome', relation: 'similar_to', pattern: 'two pointers moving inward over characters' },
  { number: 680, title: 'Valid Palindrome II', relation: 'variation_of', pattern: 'allow one mismatch and check both skips' },
];

const CODE = `function canMakePalindrome(s) {
  let l = 0
  let r = s.length - 1
  let mismatches = 0
  while (l < r) {
    if (s[l] !== s[r]) mismatches++
    l++
    r--
  }
  return mismatches <= 2
}`;

export const template = {
  category: 'Two Pointers',
  pattern: 'Count mismatched outer pairs',
  templateName: 'two-pointer-mismatch-count',
  title: 'Valid palindrome IV',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Change limit', text: 'The allowed number of changes is the mismatch count bound; here it is two.' },
    { name: 'Odd length', text: 'The middle character never needs to match, so the loop stops before it.' },
    { name: 'Already palindrome', text: 'Zero mismatches returns true with no changes.' },
  ],
  patterns: [
    { name: 'Outer pairs', text: 'Each mismatched pair needs one change, so counting pairs is enough.' },
    { name: 'Inward scan', text: 'The two pointers move toward the centre once.' },
    { name: 'Bound on changes', text: 'The condition is a count of at most two, not a full rebuild.' },
  ],
};
