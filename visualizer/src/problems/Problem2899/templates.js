// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def last_visited_integers(words):\n    nums = []\n    ans = []\n    consecutive = 0\n    for word in words:\n        if word == \"prev\":\n            consecutive += 1\n            if consecutive <= len(nums):\n                ans.append(nums[-consecutive])\n            else:\n                ans.append(-1)\n        else:\n            nums.append(int(word))\n            consecutive = 0\n    return ans\n";

export const template = {
  category: "Array",
  pattern: "Array + Simulation",
  templateName: "last-visited-integers",
  title: "Last Visited Integers",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Read words left to right: integers are recorded, and each run of prev looks back one more integer in the record." }],
};
