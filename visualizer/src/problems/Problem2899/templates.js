// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = "def last_visited_integers(words):\n    nums = []\n    ans = []\n    consecutive = 0\n    for word in words:\n        if word == \"prev\":\n            consecutive += 1\n            if consecutive <= len(nums):\n                ans.append(nums[-consecutive])\n            else:\n                ans.append(-1)\n        else:\n            nums.append(int(word))\n            consecutive = 0\n    return ans\n";

export const template = {
  category: "Array",
  pattern: "Array + Simulation",
  templateName: "last-visited-integers",
  title: "Last Visited Integers",
  similarProblems: [
    { number: 1472, title: "Design Browser History", relation: "similar_to", pattern: "walk backward through a record of past items" },
    { number: 682, title: "Baseball Game", relation: "similar_to", pattern: "process tokens with a running record" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Extra commands", text: "Add another command by extending the token check and adjusting the record." },
    { name: "Bounded history", text: "Keep only the last k integers if the history has a fixed length." },
  ],
  patterns: [
    { name: "Core idea", text: "Read words left to right: integers are recorded, and each run of prev looks back one more integer in the record." },
    { name: "Run of prev", text: "The count of consecutive prev tokens is the look-back distance; reset it when an integer appears." },
    { name: "Not enough history", text: "If the look-back is longer than the record, the answer is -1." },
  ],
};
