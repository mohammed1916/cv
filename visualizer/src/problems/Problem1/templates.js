// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the single-pass hash-map method: store each value's index, and for each element look up its complement.

const SIMILAR = [
  { number: 167, title: 'Two Sum II - Input Array Is Sorted', relation: 'variation_of', pattern: 'the array is sorted, so two pointers replace the hash map' },
  { number: 15, title: '3Sum', relation: 'similar_to', pattern: 'fix one value, then find a complementary pair for the rest' },
  { number: 170, title: 'Two Sum III - Data structure design', relation: 'similar_to', pattern: 'keep the values in a map so each pair query is a lookup' },
];

const CODE = `def two_sum(nums, target):
    seen = {}
    for i, value in enumerate(nums):
        needed = target - value
        if needed in seen:
            return [seen[needed], i]
        seen[value] = i
    return None
`;

export const template = {
  category: 'Hashing',
  pattern: 'Complement lookup in one pass',
  templateName: 'complement-hash-map',
  title: 'Two sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target form', text: 'Change the target rule (sum, difference, product) and the complement is computed from the same stored values.' },
    { name: 'Return value', text: 'Return the indices, a boolean, or the count of pairs; the lookup stays the same and only the answer changes.' },
    { name: 'Duplicates', text: 'When a value may repeat, store only the first index if the problem needs distinct indices, or store counts if it needs every pair.' },
  ],
  patterns: [
    { name: 'Look back, not ahead', text: 'Each element is checked against values already stored, so every pair is found exactly once when its second element is reached.' },
    { name: 'Store after checking', text: 'The current value is stored after its lookup, so an element never pairs with itself.' },
    { name: 'Map from value to index', text: 'The map turns a search over earlier elements into a constant-time check on the needed value.' },
  ],
};
