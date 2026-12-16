// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Track the length of the current run of consecutive rising values as you scan once, and read each window power from that run.

const SIMILAR = [
  { number: 3254, title: 'Find the Power of K-Size Subarrays I', relation: 'variation_of', pattern: 'check each window for consecutive rising values' },
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'running value over a scan' },
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'sliding window over a scan' },
];

const CODE = `run = 1
power = []
for i in range(len(nums)):
    if i > 0 and nums[i] == nums[i - 1] + 1:
        run += 1
    else:
        run = 1
    if i >= k - 1:
        power.append(nums[i] if run >= k else -1)
return power
`;

export const template = {
  category: 'Array',
  pattern: 'Run length of rising values',
  templateName: 'rising-run-length',
  title: 'Find the Power of K-Size Subarrays II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window size', text: 'Change k to change the window length.' },
    { name: 'Consecutive rule', text: 'Values must rise by exactly one.' },
    { name: 'Short input', text: 'When fewer than k values exist, nothing is reported.' },
  ],
  patterns: [
    { name: 'One scan', text: 'Track the current run length as you move.' },
    { name: 'Window read', text: 'Each window reads the run at its end.' },
    { name: 'Reset', text: 'A break in the run starts a new count.' },
  ],
};
