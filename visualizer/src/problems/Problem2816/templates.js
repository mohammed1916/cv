// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Double the digits from the least significant end, carrying as you go, then read the result back in order.

const SIMILAR = [
  { number: 2, title: 'Add Two Numbers', relation: 'similar_to', pattern: 'digit-by-digit addition with carry' },
  { number: 445, title: 'Add Two Numbers II', relation: 'variation_of', pattern: 'stack of digits from the end' },
  { number: 43, title: 'Multiply Strings', relation: 'similar_to', pattern: 'digit products with carry' },
];

const CODE = `stack = [node.val for node in walk(head)]
carry = 0
out = []
while stack:
    d = stack.pop() * 2 + carry
    out.append(d % 10); carry = d // 10
if carry: out.append(carry)
return build_list(reversed(out))
`;

export const template = {
  category: 'Linked List',
  pattern: 'Stack of digits with carry',
  templateName: 'digit-stack-carry',
  title: 'Double a Number Represented as a Linked List',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Carry', text: 'A digit above nine carries into the next place.' },
    { name: 'Single digit', text: 'A one-digit number doubles directly.' },
    { name: 'Length growth', text: 'The result can gain a leading digit.' },
  ],
  patterns: [
    { name: 'Stack from the end', text: 'Digits are used from the least significant end.' },
    { name: 'Carry', text: 'Each doubled digit may carry.' },
    { name: 'Rebuild order', text: 'The result is read back in the original order.' },
  ],
};
