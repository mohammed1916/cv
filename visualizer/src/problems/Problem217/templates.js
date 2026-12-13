// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the single-pass set method: remember each value seen so far, and stop when a value returns.

const SIMILAR = [
  { number: 219, title: 'Contains Duplicate II', relation: 'variation_of', pattern: 'the same set idea, but a repeat only counts when its indices are within k of each other' },
  { number: 220, title: 'Contains Duplicate III', relation: 'similar_to', pattern: 'a repeat check where the match is by value range rather than exact equality' },
  { number: 242, title: 'Valid Anagram', relation: 'similar_to', pattern: 'a hash-based count of the values seen, compared at the end instead of stopping at the first repeat' },
];

const CODE = `def contains_duplicate(nums):
    seen = set()
    for value in nums:
        if value in seen:
            return True
        seen.add(value)
    return False
`;

export const template = {
  category: 'Hashing',
  pattern: 'Seen-set scan with early exit',
  templateName: 'seen-set-scan',
  title: 'Contains duplicate',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Distance limit', text: 'Store the index with each value and check the distance when a repeat appears, as in the indexed variant.' },
    { name: 'Count instead of yes or no', text: 'Store counts rather than presence when the question asks how many values repeat.' },
    { name: 'Return value', text: 'Return the repeated value or its position instead of a boolean; the scan stays the same.' },
  ],
  patterns: [
    { name: 'Check before adding', text: 'A value is looked up before it is stored, so a single occurrence never matches itself.' },
    { name: 'Stop at the first proof', text: 'One repeat settles the answer, so the scan can return immediately.' },
    { name: 'Set for membership', text: 'The set turns the search over earlier values into a constant-time check.' },
  ],
};
