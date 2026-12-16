// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1527, title: 'Patients With a Condition', relation: 'similar_to', pattern: 'match a word inside text, using spaces so only whole words count' },
  { number: 1517, title: 'Find Users With Valid E-Mails', relation: 'similar_to', pattern: 'filter rows by a text pattern' },
];

const CODE = `def count_occurrences(files):
    rows = []
    for word in ["bear", "bull"]:
        pattern = " " + word + " "       # spaces make the match a whole word
        matches = sum(1 for content in files["content"] if pattern in content)
        rows.append({"word": word, "occurrences": matches})
    return rows
`;

export const template = {
  category: 'Strings',
  pattern: 'Whole-word test per row',
  templateName: 'padded-word-row-count',
  title: 'Count files that mention each word as a whole word',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Word list', text: 'Change the list of words; the test stays the same.' },
    { name: 'Punctuation', text: 'Pad with punctuation or normalise the text when the input has it.' },
    { name: 'Count of occurrences', text: 'Count every match in a row instead of one per row.' },
  ],
  patterns: [
    { name: 'Padding makes whole words', text: 'A space on each side stops a word matching inside a longer word.' },
    { name: 'One test per row', text: 'Each file is tested once per word.' },
    { name: 'Rows in a fixed order', text: 'The output follows the word list order.' },
  ],
};
