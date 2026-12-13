// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the carry-propagation scan: start at the least significant digit, stop at the first digit that can absorb the carry.

const SIMILAR = [
  { number: 989, title: 'Add to Array-Form of Integer', relation: 'variation_of', pattern: 'add a whole number to a digit array, so the same right-to-left carry walk applies' },
  { number: 415, title: 'Add Strings', relation: 'similar_to', pattern: 'two digit strings are added from the right with a carry that moves left' },
  { number: 2, title: 'Add Two Numbers', relation: 'similar_to', pattern: 'digits stored least significant first are summed while a carry is kept' },
];

const CODE = `def plus_one(digits):
    result = list(digits)
    for i in range(len(result) - 1, -1, -1):
        if result[i] < 9:
            result[i] += 1
            return result
        result[i] = 0
    return [1] + result
`;

export const template = {
  category: 'Array',
  pattern: 'Carry propagation from the last digit',
  templateName: 'carry-from-the-end',
  title: 'Plus one',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Addend', text: 'Change the value being added (a larger number, or another digit array) and the scan still starts at the last position, with the carry taken from the sum at each digit.' },
    { name: 'Base', text: 'Use a different base than ten, such as binary, by changing the overflow limit from 9 to base minus one and the reset value stays zero.' },
    { name: 'Return value', text: 'Return the digits in a new list, modify them in place, or report whether an extra leading digit was created; the walk itself stays the same.' },
  ],
  patterns: [
    { name: 'Stop at the first absorber', text: 'Once a digit below the limit takes the carry, nothing to its left can change, so the scan returns immediately.' },
    { name: 'Reset and pass on', text: 'A digit at the limit becomes zero and hands the carry to the position on its left.' },
    { name: 'Extra digit only when needed', text: 'The leading digit is added only when every position overflowed, which is the one case where the length grows.' },
  ],
};
