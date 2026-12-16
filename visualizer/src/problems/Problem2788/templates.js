// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a split-and-filter pass: split each word on the separator and drop the empty pieces.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a single pass over items with a test on each' },
  { number: 1859, title: 'Sorting the Sentence', relation: 'similar_to', pattern: 'split text and rebuild a list' },
];

const CODE = `def splitWordsBySeparator(words, separator):
    result = []
    for word in words:
        for part in word.split(separator):
            if part:                     # empty pieces are dropped
                result.append(part)
    return result
`;

export const template = {
  category: 'Strings',
  pattern: 'Split and filter',
  templateName: 'split-keep-nonempty',
  title: 'Split strings by separator',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Separator', text: 'Change the separator, or split on several characters.' },
    { name: 'Empty pieces', text: 'Keep empty pieces when the output needs their positions.' },
  ],
  patterns: [
    { name: 'Split then filter', text: 'Split each word, then keep only the non-empty parts.' },
    { name: 'Keep the order', text: 'Parts appear in the same order as the input.' },
  ],
};
