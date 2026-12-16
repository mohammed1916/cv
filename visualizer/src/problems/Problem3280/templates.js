// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a base conversion: write the year, month and day in binary and join them with separators.

export const template = {
  category: 'Math',
  pattern: 'Convert parts to binary and join',
  templateName: 'binary-part-join',
  title: 'Convert date to binary',
  similarProblems: [
    { number: 762, title: 'Prime Number of Set Bits in Binary Representation', relation: 'similar_to', pattern: 'convert to binary and count bits' },
    { number: 1009, title: 'Complement of Base 10 Integer', relation: 'similar_to', pattern: 'work on the binary digits of a number' },
  ],
  code: `def date_to_binary(date):
    year, month, day = date.split("-")
    parts = [int(year), int(month), int(day)]
    # each part is written in binary without leading zeros, then joined with dashes
    return "-".join(format(p, "b") for p in parts)
`,
  commonChanges: [
    { name: 'Format', text: 'Change the join string or the order of the parts when the output shape changes.' },
  ],
  patterns: [
    { name: 'Per-part conversion', text: 'Convert each component separately, then join them.' },
  ],
};
