// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts letters, groups letters by frequency, then keeps the group with the most distinct letters.

const SIMILAR = [
  { number: 1207, title: 'Unique Number of Occurrences', relation: 'similar_to', pattern: 'frequency table, then a test on the counts' },
  { number: 451, title: 'Sort Characters By Frequency', relation: 'similar_to', pattern: 'group characters by how often they appear' },
];

const CODE = `from collections import Counter, defaultdict

def majority_frequency_characters(s):
    freq = Counter(s)                    # how often each letter appears
    groups = defaultdict(set)            # frequency -> letters with that frequency
    for ch, f in freq.items():
        groups[f].add(ch)
    best_f = max(groups, key=lambda f: (len(groups[f]), f))
    return "".join(sorted(groups[best_f]))
`;

export const template = {
  category: 'Strings',
  pattern: 'Group by frequency, pick the largest group',
  templateName: 'frequency-group-pick',
  title: 'Majority frequency characters',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tie rule', text: 'Change the tie break in the max key when ties go to the smaller frequency.' },
    { name: 'Output', text: 'Return the letters in another order when the statement asks for it.' },
  ],
  patterns: [
    { name: 'Group, then pick', text: 'Letters are grouped by count first, and one group is chosen from the groups.' },
    { name: 'Explicit tie break', text: 'A tuple key makes the choice fully determined.' },
  ],
};
