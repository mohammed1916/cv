// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts both arrays by value and pairs them up, then divides the total difference by four.

const SIMILAR = [
  { number: 1437, title: 'Check If All 1s Are at Least Length K Places Away', relation: 'similar_to', pattern: 'compare sorted values position by position' },
  { number: 1846, title: 'Maximum Element After Decreasing and Rearranging', relation: 'similar_to', pattern: 'sorting decides the best pairing' },
];

const CODE = `function minOperations(nums, target) {
  const a = [...nums].filter(v => v % 2 === 1).sort((x, y) => x - y)
  const b = [...nums].filter(v => v % 2 === 0).sort((x, y) => x - y)
  const c = [...target].filter(v => v % 2 === 1).sort((x, y) => x - y)
  const d = [...target].filter(v => v % 2 === 0).sort((x, y) => x - y)
  let total = 0
  for (let i = 0; i < a.length; i++) total += Math.abs(a[i] - c[i])
  for (let i = 0; i < b.length; i++) total += Math.abs(b[i] - d[i])
  return total / 4
}`;

export const template = {
  category: 'Greedy',
  pattern: 'Sorted pairing by parity',
  templateName: 'sorted-parity-pairing',
  title: 'Minimum number of operations to make arrays similar',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Parity split', text: 'Odd and even values are matched separately, because a move keeps parity.' },
    { name: 'Total', text: 'Each operation changes the total difference by at most four, so the sum is divided by four.' },
    { name: 'Equal arrays', text: 'If every value already matches, the total is zero.' },
  ],
  patterns: [
    { name: 'Sort both sides', text: 'Sorted matching minimises the sum of absolute differences.' },
    { name: 'Separate parity', text: 'Only values with the same parity can exchange.' },
    { name: 'Divide by four', text: 'The reduction per operation fixes the final count.' },
  ],
};
