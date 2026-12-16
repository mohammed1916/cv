// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Matrix',
  pattern: "Count the blue cells",
  templateName: "make-a-square-with-the-same-color",
  title: "Make a Square with the Same Color",
  similarProblems: [
    { number: 2428, title: 'Maximum Sum of an Hourglass', relation: 'similar_to', pattern: 'scan every small window in a grid' },
    { number: 840, title: 'Magic Squares In Grid', relation: 'similar_to', pattern: 'test each fixed-size square' },
  ],
  code: python,
  commonChanges: [
    { name: 'Larger window', text: 'A bigger square needs a different count rule.' },
    { name: 'More colours', text: 'With more colours, test whether one colour makes up enough cells.' },
  ],
  patterns: [
    { name: 'Every 2 by 2', text: 'Slide the window over every top-left cell.' },
    { name: 'Count one colour', text: 'A square works when one colour has at least three cells.' },
  ],
};
