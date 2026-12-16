// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the verification join: each check row is compared with the expected result and the mismatches are listed.

const SIMILAR = [
  { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'compare rows with related rows' },
];

const CODE = `# Sketch in Python: checks map a day to a result, expected is the recorded result.
def verify(checks, expected):
    out = []
    for day, result in sorted(checks):
        if expected.get(day) != result:
            out.append(day)
    return out
`;

export const template = {
  category: 'SQL',
  pattern: 'Compare recorded values with expected',
  templateName: 'compare-expected-rows',
  title: 'Second day verification',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Join key', text: 'Change the key that links the two tables.' },
    { name: 'Mismatch rule', text: 'Change the comparison when a tolerance is allowed.' },
  ],
  patterns: [
    { name: 'Join then compare', text: 'Match rows first, then test each pair.' },
    { name: 'Missing values', text: 'Decide how a row with no match is treated.' },
  ],
};
