// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a design class with a dictionary of cell values and a sum formula that is stored per cell.

const SIMILAR = [
  { number: 355, title: 'Design Twitter', relation: 'similar_to', pattern: 'a design class with stored state and query methods' },
  { number: 706, title: 'Design HashMap', relation: 'similar_to', pattern: 'a design class that keeps a dictionary of values' },
];

const CODE = `class Spreadsheet:
    def __init__(self, rows):
        self.cells = {}                # "A1" -> int value

    def set_cell(self, cell, value):
        self.cells[cell] = value

    def reset_cell(self, cell):
        self.cells.pop(cell, None)

    def get_value(self, formula):
        # formula is "=X+Y" where X and Y are cells or integers
        left, right = formula[1:].split("+")
        return self.value_of(left) + self.value_of(right)

    def value_of(self, token):
        if token[0].isalpha():
            return self.cells.get(token, 0)
        return int(token)
`;

export const template = {
  category: 'Design',
  pattern: 'Store values, answer formulas',
  templateName: 'store-and-evaluate',
  title: 'Spreadsheet with cells and sum formulas',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Formula', text: 'Change the parser when formulas use other operators.' },
    { name: 'Storage', text: 'Keep a cached value per formula when many reads repeat.' },
    { name: 'Default', text: 'Change the default value when an empty cell should read as something else.' },
  ],
  patterns: [
    { name: 'Store then read', text: 'Writes change a dictionary, and reads evaluate on demand.' },
    { name: 'Parse tokens', text: 'Each token is either a cell name or a number.' },
  ],
};
