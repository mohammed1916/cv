// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps a running a-minus-b balance; the letters left after balanced removals are the final imbalance.

const SIMILAR = [
  { number: 1003, title: 'Check If Word Is Valid After Substitutions', relation: 'similar_to', pattern: 'a stack or running count removes matched letters' },
  { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'matched pairs cancel as the scan goes' },
];

const CODE = `def min_length_after_removals(s):
    balance = 0
    for ch in s:
        if ch == "a":
            balance += 1                 # an unmatched a
        elif ch == "b":
            balance -= 1                 # a b that can cancel an earlier a
    return abs(balance)                  # letters left over after balanced removals
`;

export const template = {
  category: 'Strings',
  pattern: 'Running balance of paired letters',
  templateName: 'running-balance-cancel',
  title: 'Minimum string length after balanced removals',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair letters', text: 'Change the two letters that cancel when the pairs differ.' },
    { name: 'Output', text: 'Return the count of each letter instead when the statement asks for them.' },
  ],
  patterns: [
    { name: 'Signed count', text: 'One signed number tracks what is left to cancel.' },
    { name: 'Leftover is the answer', text: 'The remaining imbalance is the length that cannot be removed.' },
  ],
};
