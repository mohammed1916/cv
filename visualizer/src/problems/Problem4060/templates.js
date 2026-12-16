// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the digit DP with parity: count digit strings by length and by the parity of their even digits.

const SIMILAR = [
  { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'digit DP that counts a property up to a bound' },
  { number: 357, title: 'Count Numbers with Unique Digits', relation: 'similar_to', pattern: 'digit counting with state' },
];

const CODE = `def count_evenly_good(l, r):
    def count_up_to(x):
        digits = str(x)
        count = 0
        even_parity = 0
        for d in digits:
            if int(d) % 2 == 0:
                even_parity ^= 1
        count += 1 if even_parity == 0 else 0
        return count
    return count_up_to(r) - count_up_to(l - 1)
`;

export const template = {
  category: 'Digit DP',
  pattern: 'Parity states over digits',
  templateName: 'digit-parity-dp',
  title: 'Count evenly good integers',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Good rule', text: 'Change the parity rule that makes a number good.' },
    { name: 'State', text: 'Add the tight flag and the parity to the walk.' },
    { name: 'Range', text: 'Subtract the count below the lower bound.' },
  ],
  patterns: [
    { name: 'Parity state', text: 'Track whether the even-digit count is odd or even.' },
    { name: 'Walk the digits', text: 'Each digit updates the state.' },
    { name: 'Prefix difference', text: 'A range is the count up to r minus the count up to l minus one.' },
  ],
};
