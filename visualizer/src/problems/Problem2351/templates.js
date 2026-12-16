// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Scan left to right with a set; the first letter already seen is the answer.

const SIMILAR = [
  { number: 387, title: 'First Unique Character in a String', relation: 'similar_to', pattern: 'one scan with a set or counts' },
  { number: 442, title: 'Find All Duplicates in an Array', relation: 'similar_to', pattern: 'repeat detection' },
  { number: 287, title: 'Find the Duplicate Number', relation: 'similar_to', pattern: 'a repeat is found as soon as it appears' },
];

const CODE = `seen = set()
for ch in s:
    if ch in seen:
        return ch            # the second copy arrives first
    seen.add(ch)
`;

export const template = {
  category: 'General',
  pattern: 'Seen set in one scan',
  templateName: 'seen-set-scan',
  title: 'First Letter to Appear Twice',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Input rule', text: 'Require at least one repeated letter.' },
    { name: 'Case', text: 'Keep case if the rule treats letters differently.' },
    { name: 'Position', text: 'Return the letter whose second copy appears first.' },
  ],
  patterns: [
    { name: 'One scan', text: 'A set answers membership in constant time.' },
    { name: 'Early exit', text: 'The first repeat found is the answer.' },
    { name: 'Second copy timing', text: 'The answer is decided by the second occurrence, not the first.' },
  ],
};
