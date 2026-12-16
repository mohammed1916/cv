// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Sort and push the median",
  templateName: "minimum-operations-to-make-median-of-array-equal-to-k",
  title: "Minimum Operations to Make Median of Array Equal to K",
  similarProblems: [
    { number: 462, title: 'Minimum Moves to Equal Array Elements II', relation: 'similar_to', pattern: 'cost measured from a median' },
    { number: 2033, title: 'Minimum Operations to Make a Uni-Value Grid', relation: 'similar_to', pattern: 'moves to one shared value' },
  ],
  code: python,
  commonChanges: [
    { name: 'Even length', text: 'For an even length, the larger middle value is the one to land on k.' },
    { name: 'Unit steps', text: 'Each operation changes a value by one, so the cost is the difference.' },
  ],
  patterns: [
    { name: 'Sort', text: 'Sort so the median sits in the middle.' },
    { name: 'Pay one side', text: 'If the median is below k raise the middle and above values; if above, lower the middle and below values.' },
  ],
};
