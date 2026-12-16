// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts digit peaks and valleys for every number in a range.

const SIMILAR = [
  { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'count digit properties over a range by looking at each digit position' },
  { number: 902, title: 'Numbers At Most N Given Digit Set', relation: 'similar_to', pattern: 'digit-by-digit counting over the decimal form of a bound' },
];

const CODE = `def waviness(x):
    d = str(x)
    total = 0
    for i in range(1, len(d) - 1):          # interior digits only
        if d[i] > d[i - 1] and d[i] > d[i + 1]:
            total += 1                       # peak
        elif d[i] < d[i - 1] and d[i] < d[i + 1]:
            total += 1                       # valley
    return total

def total_waviness(lo, hi):
    return sum(waviness(x) for x in range(lo, hi + 1))
`;

export const template = {
  category: 'Digit Processing',
  pattern: 'Local extremes in digits',
  templateName: 'digit-local-extremes',
  title: 'Total waviness of numbers in a range',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window of digits', text: 'Change the comparison window to inspect more neighbours at each position.' },
    { name: 'Range size', text: 'A small range can be scanned directly; a large range needs a digit-by-digit count.' },
  ],
  patterns: [
    { name: 'Interior positions', text: 'The first and last digit have only one neighbour, so they never count as peaks or valleys.' },
    { name: 'Scan the digits', text: 'Convert the number to text and compare neighbouring characters.' },
  ],
};
