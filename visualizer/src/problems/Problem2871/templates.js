// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `from functools import reduce

def max_subarrays(nums):
    total = reduce(lambda a, b: a & b, nums)
    if total != 0:
        return 1                          # the whole array is needed to reach the minimum
    running = -1                          # -1 is all bits set, the AND identity
    count = 0
    for value in nums:
        running &= value
        if running == 0:                  # close a block as soon as the AND reaches zero
            count += 1
            running = -1
    return count
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Greedy close on a zero AND',
  templateName: 'greedy-zero-and-blocks',
  title: 'Most blocks whose AND values are zero',
  similarProblems: [
    { number: 2411, title: "Smallest Subarrays With Maximum Bitwise OR", relation: "similar_to", pattern: "bitwise aggregate over subarrays" },
    { number: 2419, title: "Longest Subarray With Maximum Bitwise AND", relation: "similar_to", pattern: "reason about when a bitwise AND stays large" },
    { number: 1521, title: "Find a Value of a Mysterious Function Closest to Target", relation: "similar_to", pattern: "running AND values only shrink" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Target", text: "Change the zero check to the target value of the block." },
    { name: "Operator", text: "Use OR or XOR with its own identity value in the same loop." },
    { name: "Single block", text: "A non-zero total means the answer is one, as above." },
  ],
  patterns: [
    { name: "AND only shrinks", text: "A running AND can only lose bits, so it reaches zero at most once per block." },
    { name: "Close early", text: "Closing a block at the first zero leaves the most room for later blocks." },
    { name: "Identity start", text: "An all-bits value is the starting point for the AND." },
  ],
};
