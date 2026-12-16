// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a fixed-window count: for each window of length three, test the condition and count the matches.

export const template = {
  category: 'Sliding Window',
  pattern: 'Fixed-length window test',
  templateName: 'fixed-window-count',
  title: 'Count subarrays of length three with a condition',
  similarProblems: [
    { number: 643, title: 'Maximum Average Subarray I', relation: 'similar_to', pattern: 'a fixed-length window over the array' },
  ],
  code: `def count_windows(nums):
    count = 0
    for i in range(len(nums) - 2):
        a, b, c = nums[i], nums[i + 1], nums[i + 2]
        # the condition on the middle value and its neighbours
        if a + c * 2 == b:
            count += 1
    return count
`,
  commonChanges: [
    { name: 'Window length', text: 'Change the window length; the fixed-window loop stays.' },
  ],
  patterns: [
    { name: 'Fixed window', text: 'Check every window of the same length in one pass.' },
  ],
};
