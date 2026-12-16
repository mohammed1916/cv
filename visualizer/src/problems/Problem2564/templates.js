// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Build a table from each binary substring starting with 1 to its shortest location, then answer every query by lookup.

const SIMILAR = [
  { number: 1404, title: 'Number of Steps to Reduce a Number in Binary Form to One', relation: 'similar_to', pattern: 'walk the binary digits' },
  { number: 190, title: 'Reverse Bits', relation: 'similar_to', pattern: 'binary digits by position' },
  { number: 1015, title: 'Smallest Integer Divisible by K', relation: 'similar_to', pattern: 'remainders by value' },
];

const CODE = `best = {}                                  # value -> shortest (left, right) that spells it
for left in range(len(s)):
    if s[left] == '0': continue
    value = 0
    for right in range(left, min(len(s), left + 30)):
        value = value * 2 + int(s[right])
        best.setdefault(value, (left, right))
return [best.get(a ^ b, [-1, -1]) for a, b in queries]
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Shortest binary location per value',
  templateName: 'shortest-xor-location',
  title: 'Substring XOR Queries',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query count', text: 'Many queries favour one table built once.' },
    { name: 'Leading zeros', text: 'Substrings starting with 0 are skipped unless the value is zero.' },
    { name: 'Length limit', text: 'Values fit in a bounded number of bits.' },
  ],
  patterns: [
    { name: 'Table once', text: 'One scan answers every query.' },
    { name: 'Shortest first', text: 'Keep the first location seen for each value.' },
    { name: 'Bit limit', text: 'Thirty bits cover the values in the rule.' },
  ],
};
