// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: One dropped reading check.
const CODE = `def faulty_sensor(sensor1, sensor2):
    n = len(sensor1)
    found = []
    for candidate in (1, 2):
        faulty = sensor1 if candidate == 1 else sensor2
        good = sensor2 if candidate == 1 else sensor1
        for drop in range(n):                      # position the faulty sensor dropped
            ok = True
            for k in range(n - 1):                 # later readings sit one slot to the left
                src = k if k < drop else k + 1
                if faulty[k] != good[src]:
                    ok = False
                    break
            if ok:
                found.append(candidate)
                break
    return found[0] if len(found) == 1 else -1
`;

export const template = {
  category: 'Arrays',
  pattern: 'One dropped reading check',
  templateName: 'drop-one-compare',
  title: 'Find the sensor that gave one bad reading',
  similarProblems: [
    { number: 680, title: 'Valid Palindrome II', relation: 'similar_to', pattern: 'allow one skip, then check the rest' },
    { number: 1909, title: 'Remove One Element to Make the Array Strictly Increasing', relation: 'similar_to', pattern: 'try dropping one element and compare the rest' },
  ],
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
