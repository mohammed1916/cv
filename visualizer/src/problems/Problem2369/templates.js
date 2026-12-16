// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template fills ok[i] for each prefix length: the prefix splits into valid pieces of two or three equal or consecutive values.

const SIMILAR = [
  { number: 91, title: 'Decode Ways', relation: 'similar_to', pattern: 'a prefix DP that looks back two or three steps' },
  { number: 139, title: 'Word Break', relation: 'similar_to', pattern: 'prefix booleans built from earlier prefixes' },
];

const CODE = `function validPartition(nums) {
  const n = nums.length
  const ok = Array(n + 1).fill(false)
  ok[0] = true
  for (let i = 1; i <= n; i++) {
    if (i >= 2 && ok[i - 2] && nums[i - 1] === nums[i - 2]) ok[i] = true
    if (i >= 3 && ok[i - 3]) {
      const [a, b, c] = [nums[i - 3], nums[i - 2], nums[i - 1]]
      if (a === b && b === c) ok[i] = true
      if (b === a + 1 && c === b + 1) ok[i] = true
    }
  }
  return ok[n]
}`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Prefix booleans with a short look-back',
  templateName: 'prefix-bool-lookback',
  title: 'Check if there is a valid partition for the array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair rule', text: 'A piece of two equal values is valid, so ok[i] looks back two steps.' },
    { name: 'Triple rule', text: 'A piece of three values is valid when they are equal or consecutive.' },
    { name: 'Empty prefix', text: 'The empty prefix is valid, which starts the recurrence.' },
  ],
  patterns: [
    { name: 'Prefix truth table', text: 'Each entry says whether the first i values can be split validly.' },
    { name: 'Bounded look-back', text: 'Only pieces of length two or three exist, so only two earlier entries matter.' },
    { name: 'Answer at the end', text: 'The answer is the truth value for the whole array.' },
  ],
};
