// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy largest-first method: walk value/symbol pairs from largest to smallest and take each pair as many times as it fits.

const SIMILAR = [
  { number: 13, title: 'Roman to Integer', relation: 'variation_of', pattern: 'the reverse direction: read symbol pairs and add or subtract their values' },
  { number: 273, title: 'Integer to English Words', relation: 'similar_to', pattern: 'split the number into place-value chunks, largest first, and emit a word for each chunk' },
];

const CODE = `def int_to_roman(num):
    pairs = [(1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'), (100, 'C'), (90, 'XC'),
             (50, 'L'), (40, 'XL'), (10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')]
    result = ''
    for value, symbol in pairs:
        while num >= value:
            result += symbol
            num -= value
    return result
`;

export const template = {
  category: 'Greedy',
  pattern: 'Largest value first',
  templateName: 'greedy-largest-first-pairs',
  title: 'Integer to Roman numeral',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Value table', text: 'Keep the table ordered from largest to smallest, including the subtractive pairs, so each greedy step is the biggest one that fits.' },
    { name: 'Repeat count', text: 'A pair may be used several times, so the inner loop repeats while the remaining number still reaches its value.' },
    { name: 'Input range', text: 'The table covers values up to 3999; a larger input needs extra pairs with an overline or a different symbol set.' },
  ],
  patterns: [
    { name: 'Greedy is safe here', text: 'Each symbol in the table is at least as large as any sum of smaller symbols it could replace, so taking the largest fit first never hurts.' },
    { name: 'Subtractive pairs', text: 'CM, CD, XC, XL, IX and IV are included as their own entries, so the loop never has to look ahead.' },
    { name: 'Consume the number', text: 'Subtracting each value from the remaining number tracks exactly what is still left to write.' },
  ],
};
