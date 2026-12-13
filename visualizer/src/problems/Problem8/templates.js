// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix-scan method: skip spaces, read an optional sign, read digits, then clamp to the 32-bit range.

const SIMILAR = [
  { number: 7, title: 'Reverse Integer', relation: 'similar_to', pattern: 'build the number digit by digit and check the 32-bit range before each step' },
  { number: 65, title: 'Valid Number', relation: 'similar_to', pattern: 'scan a string left to right with optional sign and digit rules' },
];

const CODE = `def my_atoi(s):
    i = 0
    n = len(s)
    while i < n and s[i] == " ":
        i += 1
    sign = 1
    if i < n and s[i] in "+-":
        sign = -1 if s[i] == "-" else 1
        i += 1
    result = 0
    while i < n and "0" <= s[i] <= "9":
        result = result * 10 + int(s[i])
        i += 1
    result *= sign
    if result < -2**31:
        return -2**31
    if result > 2**31 - 1:
        return 2**31 - 1
    return result
`;

export const template = {
  category: 'Strings',
  pattern: 'Prefix scan with clamp',
  templateName: 'prefix-scan-clamp',
  title: 'String to integer with a 32-bit clamp',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Leading characters', text: 'Skip only the characters the statement allows at the start, such as spaces, before the optional sign.' },
    { name: 'Sign handling', text: 'Read at most one sign character. Any other character at that position ends the number without a sign.' },
    { name: 'Range rule', text: 'Clamp after the digits are read when the range only applies to the final value. Check before each digit when intermediate values must stay in range.' },
  ],
  patterns: [
    { name: 'One forward pointer', text: 'Each stage only moves the index forward, so the whole string is read once.' },
    { name: 'Stop at the first mismatch', text: 'The first character that breaks the expected form ends the number. The rest of the string is ignored.' },
    { name: 'Clamp the final value', text: 'Compute the signed value first, then limit it to the allowed bounds, so the sign is applied before the comparison.' },
  ],
};
