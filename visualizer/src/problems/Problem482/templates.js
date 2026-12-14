// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a right-to-left regroup: remove the separator, then cut the key into groups from the end so the first group may be shorter.

const SIMILAR = [
  { number: 68, title: "Text Justification", relation: 'similar_to', pattern: "split text into fixed-size pieces and place the leftover at one end" },
  { number: 6, title: "Zigzag Conversion", relation: 'similar_to', pattern: "a fixed pattern of positions decides where each character goes" },
  { number: 1108, title: "Defanging an IP Address", relation: 'similar_to', pattern: "rewrite a string by replacing or inserting characters in one pass" },
];

const CODE = `class Solution:
    def licenseKeyFormatting(self, s: str, k: int) -> str:
        key = s.replace('-', '').upper()
        first = len(key) % k or k
        parts = [key[:first]] if key else []
        for i in range(first, len(key), k):
            parts.append(key[i:i + k])
        return '-'.join(parts)
`;

export const template = {
  category: "Strings",
  pattern: "Strip separators, then group from the end",
  templateName: "group-from-end",
  title: "License key formatting",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Group from the front", text: "Keep the first group full and let the last group be shorter." },
    { name: "Other separators", text: "Remove a different character set before grouping." },
    { name: "Lowercase output", text: "Skip the upper-case step if the output must keep the original case." },
  ],
  patterns: [
    { name: "Clean first, then group", text: "Removing separators first makes the grouping arithmetic simple." },
    { name: "Shorter group goes first", text: "Counting from the end puts the remainder in the first group." },
  ],
};
