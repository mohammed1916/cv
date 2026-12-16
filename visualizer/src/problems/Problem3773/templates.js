// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template groups equal values into runs and counts the longest run for each length.

const SIMILAR = [
  { number: 443, title: 'String Compression', relation: 'similar_to', pattern: 'scan runs of equal characters and record their lengths' },
  { number: 1446, title: 'Consecutive Characters', relation: 'similar_to', pattern: 'measure each run of equal characters in one scan' },
];

const CODE = `from collections import defaultdict

def max_equal_length_runs(seq):
    runs = []                         # lengths of consecutive equal runs
    i = 0
    while i < len(seq):
        j = i
        while j < len(seq) and seq[j] == seq[i]:
            j += 1
        runs.append(j - i)
        i = j
    by_length = defaultdict(int)
    for r in runs:
        by_length[r] += 1
    return max(by_length.values(), default=0)
`;

export const template = {
  category: 'Run Length',
  pattern: 'Scan runs and count lengths',
  templateName: 'run-length-count',
  title: 'Maximum number of equal length runs',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Run key', text: 'Change the equality test to the grouping key in the statement.' },
    { name: 'Answer', text: 'Return the count, length or sum that the statement asks for from the run table.' },
  ],
  patterns: [
    { name: 'Run scan', text: 'One pass with two indices finds every maximal run.' },
    { name: 'Frequency table', text: 'A count per run length answers questions about lengths together.' },
  ],
};
