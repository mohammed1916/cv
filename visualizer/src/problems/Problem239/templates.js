// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the monotonic deque method: keep indices whose values decrease from front to back, so the front is the window maximum.

const SIMILAR = [
  { number: 1438, title: 'Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit', relation: 'variation_of', pattern: 'two monotonic deques track the window maximum and minimum at once' },
  { number: 1696, title: 'Jump Game VI', relation: 'similar_to', pattern: 'a monotonic deque keeps the best recent score inside a moving range' },
  { number: 42, title: 'Trapping Rain Water', relation: 'similar_to', pattern: 'a monotonic stack keeps the candidate boundaries that still matter' },
];

const CODE = `from collections import deque


def max_sliding_window(nums, k):
    dq = deque()
    result = []
    for i, value in enumerate(nums):
        while dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= value:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            result.append(nums[dq[0]])
    return result
`;

export const template = {
  category: 'Queue',
  pattern: 'Monotonic deque over a sliding window',
  templateName: 'monotonic-deque-window',
  title: 'Sliding window maximum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Minimum instead of maximum', text: 'Flip the comparison so the deque keeps increasing values; the front then holds the window minimum.' },
    { name: 'Window test', text: 'Change the expiry rule (index older than i minus k, or a value outside a limit) while the deque update stays the same.' },
    { name: 'Two bounds', text: 'Keep one deque for the maximum and one for the minimum when the answer depends on the spread of the window.' },
  ],
  patterns: [
    { name: 'Remove what cannot win', text: 'When a new value beats the back of the deque, those older values can never be the answer again, so they leave.' },
    { name: 'Expire from the front', text: 'The front index is checked against the window start, so stale entries leave before the answer is read.' },
    { name: 'Front is the answer', text: 'Because the deque is ordered, the front index gives the window extreme in constant time per step.' },
  ],
};
