// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the run-length count: for each letter, collect run lengths and check the longest length that appears enough times.

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'sliding window over substrings with a count rule' },
];

const CODE = `from collections import defaultdict

def longest_special(s, times=3):
    runs = defaultdict(list)                 # letter -> lengths of its runs
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        runs[s[i]].append(j - i)
        i = j
    best = -1
    for lengths in runs.values():
        lengths.sort(reverse=True)
        for L in range(1, lengths[0] + 1):
            # a run of length L contributes L-substrings; count them across runs
            count = sum(max(0, r - L + 1) for r in lengths)
            if count >= times:
                best = max(best, L)
    return best
`;

export const template = {
  category: 'Strings',
  pattern: 'Run lengths per letter',
  templateName: 'run-length-threshold',
  title: 'Longest special substring that occurs thrice',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Occurrence count', text: 'Change the threshold of repeats to the number in the question.' },
    { name: 'Character class', text: 'Group letters by class instead of by exact character when the rule allows.' },
  ],
  patterns: [
    { name: 'Runs first', text: 'Break the string into runs so each letter is handled in blocks.' },
    { name: 'Count by length', text: 'A run of length r gives r - L + 1 substrings of length L.' },
  ],
};
