// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def transform_array(nums):\n    n = len(nums)\n    result = []\n    for i in range(n):\n        landing = (i + nums[i]) % n\n        result.append(nums[landing])\n    return result\n";

export const template = {
  category: "Array",
  pattern: "Array + Bit Manipulation",
  templateName: "transformed-array",
  title: "Transformed Array",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Each index moves its value\u2019s number of steps around a circular array, using a non-negative remainder to wrap." }],
};
