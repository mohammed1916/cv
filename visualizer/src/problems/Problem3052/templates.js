// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Smallest sets first, then fill leftover',
  templateName: 'sorted-greedy-take',
  title: 'Maximize items',
  similarProblems: [
    { number: 1833, title: 'Maximum Ice Cream Bars', relation: 'similar_to', pattern: 'sort and take the cheapest first to fill a budget' },
    { number: 2279, title: 'Maximum Bags With Full Capacity of Rocks', relation: 'similar_to', pattern: 'fill the smallest gaps first with limited extra' },
  ],
  code: python,
  commonChanges: [
    { name: 'Fill largest first', text: 'Taking big sets first instead of small ones usually packs fewer sets.' },
    { name: 'Different category rule', text: 'Change the test that picks which category is packed first.' },
  ],
  patterns: [
    { name: 'Total per category', text: 'Each category becomes one set sized by its summed footprint.' },
    { name: 'Smallest first, then fill', text: 'Pack the smallest prime sets first, then use the leftover space for the others.' },
  ],
};
