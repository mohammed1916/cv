// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Round the purchase to the nearest multiple of ten, then subtract that amount from the starting balance.

const SIMILAR = [
  // Only loose matches exist for this small arithmetic rule.
  { number: 2864, title: 'Maximum Odd Binary Number', relation: 'similar_to', pattern: 'a simple rule on digits' },
  { number: 29, title: 'Divide Two Integers', relation: 'similar_to', pattern: 'integer arithmetic with bounds' },
];

const CODE = `rounded = ((purchase + 5) // 10) * 10     # nearest multiple of ten, halves go up
return 100 - rounded
`;

export const template = {
  category: 'Math',
  pattern: 'Round to the nearest ten',
  templateName: 'round-to-ten',
  title: 'Account Balance After Rounded Purchase',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Boundary', text: 'A purchase that ends in five rounds up.' },
    { name: 'Range', text: 'Purchases stay between 0 and 100.' },
    { name: 'Balance', text: 'The balance starts at 100.' },
  ],
  patterns: [
    { name: 'Shift and floor', text: 'Adding 5 turns rounding into floor division.' },
    { name: 'Distance', text: 'The purchase is compared to its nearest multiple of ten.' },
    { name: 'Integer maths', text: 'Stay in integers to avoid float errors.' },
  ],
};
