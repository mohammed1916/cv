// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a symmetry check: a grid of words is a square exactly when row k equals column k for every k.

const SIMILAR = [
  { number: 832, title: "Flipping an Image", relation: 'similar_to', pattern: "read a grid by rows and by columns to compare its shape" },
  { number: 1662, title: "Check If Two String Arrays are Equivalent", relation: 'similar_to', pattern: "join or compare two arrays of strings position by position" },
  { number: 212, title: "Word Search II", relation: 'similar_to', pattern: "a grid of letters read as strings in more than one direction" },
];

const CODE = `class Solution:
    def validWordSquare(self, words: List[str]) -> bool:
        for r, row in enumerate(words):
            for c, ch in enumerate(row):
                if c >= len(words) or r >= len(words[c]) or words[c][r] != ch:
                    return False
        return True
`;

export const template = {
  category: "Strings",
  pattern: "Compare each row with the matching column",
  templateName: "row-column-symmetry",
  title: "Valid word square",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Rectangle", text: "Reject any row whose length differs from the number of rows, or compare to a column count instead." },
    { name: "Palindrome check", text: "Compare each row with its own reverse rather than with a column." },
    { name: "Early exit", text: "Stop at the first mismatch, which is what the check already does." },
  ],
  patterns: [
    { name: "Rows against columns", text: "A square of words is symmetric: the k-th row and the k-th column spell the same word." },
    { name: "Bounds before indexing", text: "Check that the column exists and is long enough before reading a letter from it." },
  ],
};
