// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is run-length reading: scan a string, group equal neighbours, and write each group as a count and a value.

const SIMILAR = [
  { number: 443, title: 'String Compression', relation: 'similar_to', pattern: 'scan runs of equal characters with a pointer and write count then character' },
  { number: 271, title: 'Encode and Decode Strings', relation: 'variation_of', pattern: 'write a length prefix before each piece so the reader can split the output' },
  { number: 22, title: 'Generate Parentheses', relation: 'variation_of', pattern: 'build the next string from the previous one by a fixed rule, one character at a time' },
];

const CODE = `class Solution:
    def countAndSay(self, n: int) -> str:
        term = "1"
        for _ in range(n - 1):
            parts = []
            i = 0
            while i < len(term):
                j = i
                while j < len(term) and term[j] == term[i]:
                    j += 1
                parts.append(str(j - i) + term[i])
                i = j
            term = "".join(parts)
        return term
`;

export const template = {
  category: 'String',
  pattern: 'Run-length reading of the previous term',
  templateName: 'run-length-scan',
  title: 'Count and say',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count by a different rule', text: 'Keep the same scan but write a different summary of each run, such as its length only or its value only.' },
    { name: 'Group by value, not by run', text: 'Count every occurrence of each digit across the whole term instead of only consecutive runs.' },
    { name: 'Start from another term', text: 'Change the seed term from "1" and keep the same reading rule.' },
  ],
  patterns: [
    { name: 'Pointer that stops at a change', text: 'An inner pointer moves while the value repeats; the run is the gap between the two pointers.' },
    { name: 'Build the next term from the last', text: 'Each term is produced only from the term before it, so the loop keeps one previous value and one new one.' },
    { name: 'Output size grows', text: 'Terms grow roughly by a constant factor, so the work per step is proportional to the length of the term it reads.' },
  ],
};
