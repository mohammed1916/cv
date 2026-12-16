// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sliding window that compares each window with its sorted copy to find the shortest unsorted span.

const SIMILAR = [
  { number: 581, title: 'Shortest Unsorted Continuous Subarray', relation: 'variation_of', pattern: 'the first and last positions that differ from the sorted order' },
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'a sliding window over a fixed rule' },
];

const CODE = `def shortest_sort_span(window):
    sorted_w = sorted(window)
    left = 0
    while left < len(window) and window[left] == sorted_w[left]:
        left += 1
    if left == len(window):
        return 0
    right = len(window) - 1
    while right > left and window[right] == sorted_w[right]:
        right -= 1
    return right - left + 1

def answers_for_windows(nums, k):
    return [shortest_sort_span(nums[i:i + k]) for i in range(len(nums) - k + 1)]
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Compare window with its sorted copy',
  templateName: 'window-sorted-span',
  title: 'Shortest unsorted span in each window',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window size', text: 'Change k for a different window length.' },
    { name: 'Order', text: 'Change the sort to descending when the target order differs.' },
    { name: 'Speed', text: 'Use a sorted structure to update the window when the input is large.' },
  ],
  patterns: [
    { name: 'Sorted copy', text: 'Comparing with the sorted copy finds the misplaced span.' },
    { name: 'Both ends', text: 'The first and last mismatches bound the span to sort.' },
  ],
};
