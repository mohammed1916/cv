// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a regular-expression filter over text, keeping rows whose text contains a fixed pattern.

const SIMILAR = [
  { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'scan the text for a fixed pattern and report where it appears' },
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'a window over characters that checks a run property' },
];

const CODE = `import re

def has_three_digit_run(text):
    return re.search(r"\\d{3}", text) is not None

def keep_rows(rows):
    # rows: list of (product_id, description); keep rows whose description has three digits in a row
    return [pid for pid, desc in rows if has_three_digit_run(desc)]
`;

export const template = {
  category: 'Pattern Matching',
  pattern: 'Filter by a text pattern',
  templateName: 'regex-row-filter',
  title: 'Keep rows whose text contains a run of digits',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Run length', text: 'Change the repeat count inside the pattern to require a longer or shorter run.' },
    { name: 'Character class', text: 'Swap the digit class for letters or a custom set when the rule changes.' },
    { name: 'Output', text: 'Change the returned fields to match the columns the view must show.' },
  ],
  patterns: [
    { name: 'Test then keep', text: 'Each row is tested once and kept or dropped on its own.' },
    { name: 'Overlapping runs', text: 'A longer run still contains a shorter run, so one search finds it.' },
  ],
};
