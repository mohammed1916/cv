// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def strong_password(password):\n    specials = \"!@#$%^&*()-+\"\n    if len(password) < 8:\n        return False\n    if not any(ch.islower() for ch in password):\n        return False\n    if not any(ch.isupper() for ch in password):\n        return False\n    if not any(ch.isdigit() for ch in password):\n        return False\n    if not any(ch in specials for ch in password):\n        return False\n    for i in range(1, len(password)):\n        if password[i] == password[i - 1]:\n            return False\n    return True\n";

export const template = {
  category: "String",
  pattern: "String + Bit Manipulation",
  templateName: "strong-password-checker-ii",
  title: "Strong Password Checker II",
  similarProblems: [
    { number: 420, title: "Strong Password Checker", relation: "similar_to", pattern: "rules on length and character classes" },
    { number: 2047, title: "Number of Valid Words in a Sentence", relation: "similar_to", pattern: "character-by-character validation" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Special characters", text: "Change the allowed special set to match a new rule without changing the loop." },
    { name: "Adjacent rule", text: "Compare each character with the one before it to catch a pair of equal neighbours." },
  ],
  patterns: [
    { name: "Class flags", text: "Track whether lower, upper, digit and special characters were each seen." },
    { name: "Single pass", text: "All checks fit in one pass, plus a length test at the start." },
  ],
};
