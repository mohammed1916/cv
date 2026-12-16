// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Agreement probes against a reference bit.
const CODE = `def guess_majority(reader):
    n = reader.length()
    base = reader.query(0, 1, 2, 3)        # compares four positions; the answer is 4, 2 or 0
    same = [True] + [None] * (n - 1)       # same[i]: position i agrees with position 0
    for i in range(4, n):
        same[i] = reader.query(1, 2, 3, i) == base
    for i in range(1, 4):                  # swap one of the first four with a later index
        probe = [4 if j == i else j for j in (0, 1, 2, 3)]
        same[i] = (reader.query(*probe) == base) == same[4]
    agree = sum(same)
    if agree > n - agree:
        return same.index(True)
    return same.index(False) if agree < n - agree else -1
`;

export const template = {
  category: 'Interactive',
  pattern: 'Agreement probes against a reference bit',
  templateName: 'oracle-pair-cancel',
  title: 'Find the majority element of a hidden array with queries',
  similarProblems: [
    { number: 169, title: 'Majority Element', relation: 'general_pattern', pattern: 'find which value holds more than half of the positions' },
    { number: 1095, title: 'Find in Mountain Array', relation: 'general_pattern', pattern: 'answer by asking an oracle instead of reading values' },
    { number: 843, title: 'Guess the Word', relation: 'general_pattern', pattern: 'interactive guessing with limited queries' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Query budget', text: 'Count the oracle calls and stop when the budget reaches its limit.' },
    { name: 'Different probe', text: 'If the oracle compares a different group size, the probe set and the way agreement is read both change.' },
    { name: 'Tie answer', text: 'When both classes are the same size, return the sentinel instead of an index.' },
  ],
  patterns: [
    { name: 'Reference class', text: 'Compare each later index with a fixed reference group, so every position is labelled same or different.' },
    { name: 'Fix the first four', text: 'The first four positions need a swap probe each, since they sit inside the reference group.' },
    { name: 'Larger class wins', text: 'Return any index of the larger class; equal classes have no majority.' },
  ],
};
