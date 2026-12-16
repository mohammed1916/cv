// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count every direction choice, then subtract the two uniform choices that never collide.

const CODE = `MOD = 1000000007
total = pow(2, n, MOD)           # every monkey picks left or right
return (total - 2) % MOD         # the two uniform choices avoid collisions
`;

const SIMILAR = [
  { number: 50, title: 'Pow(x, n)', relation: 'similar_to', pattern: 'fast exponentiation' },
  { number: 1922, title: 'Count Good Numbers', relation: 'similar_to', pattern: 'power of a base modulo 1e9+7' },
];

export const template = {
  category: 'Math',
  pattern: 'Powers minus the two safe patterns',
  templateName: 'powers-minus-safe',
  title: 'Count Collisions of Monkeys on a Polygon',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count of monkeys', text: 'Change n to change the power.' },
    { name: 'Modulo', text: 'Reduce by the rule’s modulus at each step.' },
    { name: 'Two safe choices', text: 'All-left and all-right are the only collision-free cases.' },
  ],
  patterns: [
    { name: 'Complement count', text: 'Count the bad cases by subtracting the good ones.' },
    { name: 'Fast power', text: 'Modular exponentiation handles large n.' },
    { name: 'Negative fix', text: 'Add the modulus back when the subtraction goes below zero.' },
  ],
};
