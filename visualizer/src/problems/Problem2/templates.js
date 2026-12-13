// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the digit-by-digit carry walk: add the two current digits and the carry, keep the last digit, pass the tens on.

const SIMILAR = [
  { number: 445, title: 'Add Two Numbers II', relation: 'variation_of', pattern: 'same carry walk, but the digits arrive most significant first, so they are reversed or stacked before adding' },
  { number: 67, title: 'Add Binary', relation: 'similar_to', pattern: 'the same column-by-column carry, with base 2 instead of base 10' },
  { number: 415, title: 'Add Strings', relation: 'similar_to', pattern: 'two digit strings read from the end, with a carry carried between columns' },
];

const CODE = `def add_two_numbers(l1, l2):
    result = []
    carry = 0
    i = j = 0
    while i < len(l1) or j < len(l2) or carry > 0:
        v1 = l1[i] if i < len(l1) else 0
        v2 = l2[j] if j < len(l2) else 0
        total = v1 + v2 + carry
        carry = total // 10
        result.append(total % 10)
        if i < len(l1):
            i += 1
        if j < len(l2):
            j += 1
    return result
`;

export const template = {
  category: 'Linked lists',
  pattern: 'Carry walk over two digit lists',
  templateName: 'digit-carry-walk',
  title: 'Add two numbers',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Digit order', text: 'Digits stored least significant first can be walked directly; most significant first needs reversing or a stack.' },
    { name: 'Base', text: 'Changing the base changes only the carry divisor and the digit remainder (for example 2 for binary).' },
    { name: 'Unequal lengths', text: 'An exhausted list contributes 0, and the loop keeps going while a carry remains.' },
  ],
  patterns: [
    { name: 'Carry in the loop condition', text: 'Keep looping after both inputs end while the carry is non-zero, or a final digit would be lost.' },
    { name: 'One column at a time', text: 'Each column gives one output digit (sum modulo 10) and one carry (sum divided by 10).' },
    { name: 'Pointers advance only when they have digits', text: 'A shorter list stops advancing so its last digit is not reused.' },
  ],
};
