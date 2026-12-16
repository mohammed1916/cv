// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a count of letters in the spelled-out digits, keeping the letters that appear an odd number of times.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a count table over values' },
  { number: 383, title: 'Ransom Note', relation: 'similar_to', pattern: 'count letters and compare' },
];

const CODE = `from collections import Counter

WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"]

def odd_letter_count(n):
    spelled = "".join(WORDS[int(d)] for d in str(n))
    counts = Counter(spelled)
    return sum(1 for c in counts.values() if c % 2 == 1)
`;

export const template = {
  category: 'Hash Table',
  pattern: 'Spell, count, check parity',
  templateName: 'spell-count-parity',
  title: 'Count letters with an odd total in a spelled number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Word list', text: 'Change the spelled words when the language differs.' },
    { name: 'Parity rule', text: 'Change the parity test to count letters with another property.' },
    { name: 'Output', text: 'Return the letters themselves when the question asks for them.' },
  ],
  patterns: [
    { name: 'Spell first', text: 'The number is turned into text before counting.' },
    { name: 'Parity count', text: 'A letter counts when its total is odd.' },
  ],
};
