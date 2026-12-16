// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 441, title: "Arranging Coins", relation: "similar_to", pattern: "rows grow by one and use up a supply" },
  { number: 1103, title: "Distribute Candies to People", relation: "similar_to", pattern: "simulate rows of growing size from a stock" },
];

const CODE = `def max_height(red, blue):
    def build(first, second):
        stock = [first, second]
        height = 0
        row = 1
        while True:
            side = (row - 1) % 2            # odd rows use the first colour
            if stock[side] < row:
                return height
            stock[side] -= row
            height += 1
            row += 1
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
    { name: "Colour order", text: "Try both starting colours and take the better height." },
    { name: "Row cost", text: "Change the row size growth when rows cost differently." },
    { name: "Single colour", text: "With one colour the rows no longer alternate; use one stock for all rows." },
  ],
  patterns: [
    { name: "Alternate stocks", text: "Odd rows use the first colour and even rows use the second." },
    { name: "Stop when short", text: "Stop at the first row the active colour cannot cover." },
    { name: "Both starts", text: "The best height is the maximum from the two starting colours." },
  ],
};
