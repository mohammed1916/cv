// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def transform_array(nums):\n    n = len(nums)\n    result = []\n    for i in range(n):\n        landing = (i + nums[i]) % n\n        result.append(nums[landing])\n    return result\n";

export const template = {
  category: "Array",
  pattern: "Array + Bit Manipulation",
  templateName: "transformed-array",
  title: "Transformed Array",
  similarProblems: [
    { number: 503, title: 'Next Greater Element II', relation: 'similar_to', pattern: 'circular indexing with a modulus' },
    { number: 189, title: 'Rotate Array', relation: 'similar_to', pattern: 'shift positions with wraparound' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Negative steps', text: 'A negative value moves backward; Python mod already gives a non-negative index.' },
    { name: 'Read the value, not the index', text: 'The answer takes the value at the landing index, not the index itself.' },
    { name: 'Landing rule', text: 'If the move should start from the next cell, add 1 before the modulus.' },
  ],
  patterns: [{ name: 'Core idea', text: "Each index moves its value\u2019s number of steps around a circular array, using a non-negative remainder to wrap." }],
};
