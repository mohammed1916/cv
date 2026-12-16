// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the layer sum: the tallest triangle uses rows of alternating colour, and each row cost adds the next row length.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a simple scan that tracks the best candidate' },
];

const CODE = `def max_height(red, blue):
    def build(first, second):
        height = 0
        row = 1
        while True:
            need = first if row % 2 == 1 else second   # the row alternates colours
            if need < row:
                break
            need -= row
            first, second = second, first
            height += 1
            row += 1
        return height
    return max(build(red, blue), build(blue, red))
`;

export const template = {
  category: 'Simulation',
  pattern: 'Alternating row costs',
  templateName: 'alternating-row-build',
  title: 'Maximum height of a triangle',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Start colour', text: 'Try both colours as the first row and keep the best height.' },
    { name: 'Row rule', text: 'Change the row cost when the rows grow by a different amount.' },
  ],
  patterns: [
    { name: 'Try both starts', text: 'The first row colour changes the outcome, so both are tried.' },
    { name: 'Grow until stuck', text: 'Stop at the first row that the remaining items cannot fill.' },
  ],
};
