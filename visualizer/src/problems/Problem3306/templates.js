// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: window with vowel and consonant counts. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 3258, title: "Count Substrings That Satisfy K-Constraint I", relation: "similar_to", pattern: "window counts with a bound" },
  { number: 1358, title: "Number of Substrings Containing All Three Characters", relation: "similar_to", pattern: "counts of letters over a window" },
];

const CODE = "def count_vowel_substrings(word, k):\n    vowels = set('aeiou')\n    n = len(word)\n    def count_at_least(need):\n        counts = {}\n        consonants = 0\n        right = 0\n        total = 0\n        for left in range(n):\n            while right < n and not (len(counts) == 5 and consonants >= need):\n                letter = word[right]\n                if letter in vowels:\n                    counts[letter] = counts.get(letter, 0) + 1\n                else:\n                    consonants += 1\n                right += 1\n            if len(counts) == 5 and consonants >= need:\n                total += n - right + 1\n            letter = word[left]\n            if letter in vowels:\n                counts[letter] -= 1\n                if counts[letter] == 0:\n                    del counts[letter]\n            else:\n                consonants -= 1\n        return total\n    return count_at_least(k) - count_at_least(k + 1)\n";

export const template = {
  category: "Sliding Window",
  pattern: "Window with vowel and consonant counts",
  templateName: "window-vowel-consonant",
  title: "Count of Substrings Containing Every Vowel and K Consonants II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Vowels", text: "A window must contain every vowel." },
    { name: "Consonants", text: "Exactly k consonants must be inside." },
    { name: "Counting", text: "Count windows that meet both rules." },
  ],
  patterns: [
    { name: "At least k", text: "Count windows with at least k and subtract the ones with more." },
    { name: "Track counts", text: "Keep a count of vowels and consonants in the window." },
  ],
};
