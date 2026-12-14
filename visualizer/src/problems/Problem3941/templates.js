// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def password_strength(text):\n    seen = set()\n    score = 0\n    for ch in text:\n        if ch in seen:\n            continue\n        seen.add(ch)\n        if ch.islower():\n            score += 1\n        elif ch.isupper():\n            score += 2\n        elif ch.isdigit():\n            score += 3\n        else:\n            score += 5\n    return score";

export const template = {
  category: "Hash Table",
  pattern: "Hash Table + String",
  templateName: "password-strength",
  title: "Password Strength",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Each distinct character scores once by its class: lowercase 1, uppercase 2, digit 3, and a listed symbol 5. Repeats add nothing." }],
};
