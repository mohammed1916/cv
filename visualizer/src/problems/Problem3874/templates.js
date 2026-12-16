// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template finds each peak, then counts the valid subarrays that contain exactly one peak.

const SIMILAR = [
  { number: 845, title: 'Longest Mountain in Array', relation: 'similar_to', pattern: 'find peaks and extend left and right from each one' },
];

const CODE = `def count_one_peak_subarrays(nums):
    n = len(nums)
    peak = [False] * n
    for i in range(1, n - 1):
        if nums[i - 1] < nums[i] > nums[i + 1]:
            peak[i] = True
    total = 0
    for lo in range(n):
        found = 0
        for hi in range(lo, n):
            if peak[hi]:
                found += 1
            if found == 1:
                total += 1
            elif found > 1:
                break
    return total
`;

export const template = {
  category: 'Scanning',
  pattern: 'Exactly one marked position',
  templateName: 'one-peak-window',
  title: 'Valid subarrays with exactly one peak',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Peak rule', text: 'Change the peak test to the rule in the statement.' },
    { name: 'Count target', text: 'Change the count of peaks to the number the statement asks for.' },
  ],
  patterns: [
    { name: 'Mark positions', text: 'Mark the positions with the property first, then count windows.' },
    { name: 'Stop at two', text: 'Once a second marked position appears, longer windows cannot work.' },
  ],
};
