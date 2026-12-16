// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a running tally with a tie rule: count votes as they come and keep the leader, breaking ties by name.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a single pass with a dictionary of counts' },
  { number: 169, title: 'Majority Element', relation: 'similar_to', pattern: 'track the leading candidate across a sequence' },
];

const CODE = `from collections import Counter

def election_results(votes):
    counts = Counter(votes)
    top = max(counts.values())
    # ties go to the candidate who reached the top count first
    for name in votes:
        if counts[name] == top:
            return name
    return ""
`;

export const template = {
  category: 'Counting',
  pattern: 'Count and tie break',
  templateName: 'count-leader-tiebreak',
  title: 'Election results',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tie rule', text: 'Change the tie break, such as alphabetical order or first arrival.' },
    { name: 'Weights', text: 'Add a weight per vote when votes do not count equally.' },
  ],
  patterns: [
    { name: 'Count then pick', text: 'Tally first, then choose the leader.' },
    { name: 'Explicit tie rule', text: 'State the tie break in the code so it is visible.' },
  ],
};
