// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a character-by-character rule: uppercase the first character, lowercase the rest, then join the words.

export const template = {
  category: 'Strings',
  pattern: 'Map each character with a position rule',
  templateName: 'first-letter-rule',
  title: 'First letter capitalization',
  similarProblems: [
    { number: 58, title: 'Length of Last Word', relation: 'similar_to', pattern: 'a scan over words in a string' },
    { number: 1816, title: 'Truncate Sentence', relation: 'similar_to', pattern: 'split a string into words' },
  ],
  code: `def capitalize_first(text):
    # the first character of the text is uppercase; every other character is lowercase
    if not text:
        return text
    return text[0].upper() + text[1:].lower()
`,
  commonChanges: [
    { name: 'Word rule', text: 'For each word, apply the same rule after splitting on spaces.' },
  ],
  patterns: [
    { name: 'Position rule', text: 'One rule for the first position and another for the rest.' },
  ],
};
