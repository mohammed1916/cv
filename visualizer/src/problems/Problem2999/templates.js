// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def count_powerful_integers(start, finish, limit, s):\n    if any(int(ch) > limit for ch in s):\n        return 0\n    s_value = int(s)\n    base = 10 ** len(s)\n\n    def count_prefixes(bound):\n        if bound < 0:\n            return 0\n        digits = str(bound)\n        total = 0\n        for i, ch in enumerate(digits):\n            d = int(ch)\n            rest = len(digits) - i - 1\n            total += min(d, limit + 1) * (limit + 1) ** rest\n            if d > limit:\n                return total\n        return total + 1\n\n    def count_up_to(x):\n        if x < s_value:\n            return 0\n        return count_prefixes((x - s_value) // base)\n\n    return count_up_to(int(finish)) - count_up_to(int(start) - 1)\n";

export const template = {
  category: "Math",
  pattern: "Math + Dynamic Programming",
  templateName: "count-the-number-of-powerful-integers",
  title: "Count the Number of Powerful Integers",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Every powerful integer is a prefix followed by the fixed suffix s, so count valid prefixes up to each bound and subtract." }],
};
