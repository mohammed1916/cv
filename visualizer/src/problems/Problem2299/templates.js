// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def strong_password(password):\n    specials = \"!@#$%^&*()-+\"\n    if len(password) < 8:\n        return False\n    if not any(ch.islower() for ch in password):\n        return False\n    if not any(ch.isupper() for ch in password):\n        return False\n    if not any(ch.isdigit() for ch in password):\n        return False\n    if not any(ch in specials for ch in password):\n        return False\n    for i in range(1, len(password)):\n        if password[i] == password[i - 1]:\n            return False\n    return True\n";

export const template = {
  category: "String",
  pattern: "String + Bit Manipulation",
  templateName: "strong-password-checker-ii",
  title: "Strong Password Checker II",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Check four character classes, the minimum length, and that no two adjacent characters are equal." }],
};
