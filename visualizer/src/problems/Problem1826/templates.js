// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tests each sensor as the faulty one, and checks whether the other sensor can be explained by one dropped reading.

const SIMILAR = [
  { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'find the first position where two sequences disagree' },
];

const CODE = `def faulty_sensor(sensor1, sensor2):
    def explained(bad, good):
        # bad has one extra reading; skip it and compare the rest
        i = 0
        while i < len(good) and bad[i] == good[i]:
            i += 1
        if i == len(good):
            return True
        return bad[i + 1:] == good[i:]

    if explained(sensor1, sensor2):
        return 1
    if explained(sensor2, sensor1):
        return 2
    return -1
`;

export const template = {
  category: 'Arrays',
  pattern: 'One dropped reading check',
  templateName: 'drop-one-compare',
  title: 'Find the sensor that gave one bad reading',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Two-sided rule', text: 'Test both sensors as the faulty one, as the code does.' },
    { name: 'Drop count', text: 'Allow more than one dropped reading by using a small search over skip positions.' },
    { name: 'Return value', text: 'Return the sensor number or the sentinel for no answer.' },
  ],
  patterns: [
    { name: 'Prefix then suffix', text: 'Match the prefix position by position, then check the rest after one skip.' },
    { name: 'Symmetric check', text: 'Run the same test in both directions.' },
    { name: 'First mismatch', text: 'The first differing position decides where the skip has to happen.' },
  ],
};
