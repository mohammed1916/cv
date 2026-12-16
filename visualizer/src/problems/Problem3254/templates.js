// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Check each length-k window for a run of consecutive values, and report its maximum when the run holds, or minus one otherwise.

const SIMILAR = [
  { number: 643, title: "Maximum Average Subarray I", relation: "similar_to", pattern: "a fixed-length window" },
  { number: 2653, title: "Sliding Subarray Beauty", relation: "similar_to", pattern: "a window with a rule per step" },
  { number: 1004, title: "Max Consecutive Ones III", relation: "general_pattern", pattern: "a window with a count rule" },
];

const CODE = `def power_of_subarrays(nums, k):
    answer = []
    for i in range(len(nums) - k + 1):
        window = nums[i:i + k]
        ok = all(window[j + 1] == window[j] + 1 for j in range(k - 1))
        answer.append(max(window) if ok else -1)
    return answer
`;

export const template = {
  category: "Sliding Window",
  pattern: "Window check for consecutive values",
  templateName: "window-consecutive-check",
  title: "Find the power of k-size subarrays",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Step", text: "Change the step test when values rise differently." },
    { name: "Window size", text: "Change k for other windows." },
    { name: "Power", text: "Return the minimum instead when the statement asks for it." },
  ],
  patterns: [
    { name: "Fixed window", text: "Each length-k window is checked in turn." },
    { name: "Run check", text: "A window passes when every step is one." },
    { name: "Default value", text: "A failing window reports minus one." },
  ],
};
