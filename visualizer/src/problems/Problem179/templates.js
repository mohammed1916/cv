// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a custom comparator: two items are ordered by the result of joining them in each order, then the sorted items are joined.

const SIMILAR = [
  { number: 281, title: 'Zigzag Iterator', relation: 'similar_to', pattern: 'a pairwise rule decides which item comes next' },
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'sort by a key chosen so that neighbours can be compared directly' },
  { number: 169, title: 'Majority Element', relation: 'similar_to', pattern: 'a sort whose order is not the plain numeric order' },
];

const CODE = `from functools import cmp_to_key

class Solution:
    def largestNumber(self, nums: List[int]) -> str:
        parts = [str(n) for n in nums]
        parts.sort(key=cmp_to_key(lambda a, b: -1 if a + b > b + a else (1 if a + b < b + a else 0)))
        best = "".join(parts)
        return "0" if best[0] == "0" else best
`;

export const template = {
  category: 'Sorting',
  pattern: 'Sort with a pairwise concatenation comparator',
  templateName: 'pairwise-comparator-sort',
  title: 'Largest number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Smallest concatenation', text: 'Reverse the comparator so the smaller joined string comes first.' },
    { name: 'Different key', text: 'Compare the values in a different representation, such as the reversed digits, and keep the same sort.' },
    { name: 'Leading zeros', text: 'Check the first character of the result, because all-zero input must print a single zero.' },
  ],
  patterns: [
    { name: 'Compare in pairs, sort in bulk', text: 'The order is defined for two items at a time; the sort applies that rule across the whole list.' },
    { name: 'Concatenation order is not numeric order', text: 'Ordering by the joined text answers the question, even though neither number is simply larger.' },
  ],
};
