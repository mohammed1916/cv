// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def min_rotations_with_reversal(s):\n    n = len(s)\n    digits = [int(ch) for ch in s]\n\n    def cost(a, b):\n        diff = abs(a - b)\n        return min(diff, 10 - diff)\n\n    suffix = [0] * n\n    for k in range(n - 2, -1, -1):\n        suffix[k] = suffix[k + 1] + cost(digits[k], digits[k + 1])\n    best = None\n    prefix_cost = 0\n    prev = 0\n    for k in range(n):\n        candidate = prefix_cost + cost(prev, digits[-1]) + suffix[k]\n        best = candidate if best is None else min(best, candidate)\n        prefix_cost += cost(prev, digits[k])\n        prev = digits[k]\n    return min(best, prefix_cost)\n\n\nif __name__ == \"__main__\":\n    import sys\n    text = sys.stdin.read().strip()\n    if text.startswith('\"'):\n        import json\n        text = json.loads(text)\n    print(min_rotations_with_reversal(text))\n";

export const template = {
  category: "Math",
  pattern: "Math + String",
  templateName: "minimum-rotations-to-dial-a-number-ii",
  title: "Minimum Rotations to Dial a Number II",
  similarProblems: [
    { number: 1974, title: "Minimum Time to Type Word Using Special Typewriter", relation: "similar_to", pattern: "circular distance between two symbols" },
    { number: 752, title: "Open the Lock", relation: "similar_to", pattern: "rotating dial digits to reach a target" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Dial size", text: "Here digits go round a 10-position dial. For another size, change 10 in the cost helper." },
    { name: "Reversal choice", text: "The answer takes the best of reversing some tail or not reversing at all." },
    { name: "Start position", text: "The dial starts at 0; change prev if it starts elsewhere." },
  ],
  patterns: [
    { name: "Circular step cost", text: "Moving between digits costs min(diff, 10 - diff)." },
    { name: "Suffix sums", text: "Precompute the cost of dialing each tail so each reversal point is priced in constant time." },
    { name: "No reversal", text: "Also compare against the plain left-to-right cost." },
  ],
};
