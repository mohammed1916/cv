// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template scans left to right and replaces each spelled-out digit word with its digit.

const SIMILAR = [
  { number: 8, title: 'String to Integer (atoi)', relation: 'similar_to', pattern: 'single left-to-right scan that matches fixed prefixes' },
  { number: 13, title: 'Roman to Integer', relation: 'similar_to', pattern: 'map tokens to digit values while scanning left to right' },
];

const CODE = `WORDS = {"zero": "0", "one": "1", "two": "2", "three": "3", "four": "4",
         "five": "5", "six": "6", "seven": "7", "eight": "8", "nine": "9"}

def words_to_digits(s):
    out = []
    i = 0
    while i < len(s):
        for word, digit in WORDS.items():
            if s.startswith(word, i):
                out.append(digit)
                i += len(word)       # jump past the letters of the word
                break
        else:
            out.append(s[i])
            i += 1
    return "".join(out)
`;

export const template = {
  category: 'String Scanning',
  pattern: 'Replace words while scanning',
  templateName: 'word-replace-scan',
  title: 'Convert number words to digits',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Word table', text: 'Change the table to the words used by the statement.' },
    { name: 'Overlap', text: 'Check the longest word first if one word can start inside another.' },
  ],
  patterns: [
    { name: 'Prefix match', text: 'At each position, test whether a word starts there.' },
    { name: 'Jump past match', text: 'After a match, scanning resumes after the matched letters.' },
  ],
};
