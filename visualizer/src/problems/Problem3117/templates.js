// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: 'Cut DP with a running AND',
  templateName: "minimum-sum-of-values-by-dividing-array",
  title: "Minimum Sum of Values by Dividing Array",
  similarProblems: [
    { number: 2871, title: 'Split Array Into Maximum Number of Subarrays', relation: 'similar_to', pattern: 'partition judged by bitwise AND' },
    { number: 1043, title: 'Partition Array for Maximum Sum', relation: 'similar_to', pattern: 'DP over where to cut the array' },
  ],
  code: python,
  commonChanges: [
    { name: 'Cost of a piece', text: 'Change the cost from the last element to the first or to the sum.' },
    { name: 'Fewer targets', text: 'With one target, the DP collapses to a single AND test.' },
  ],
  patterns: [
    { name: 'DP over cuts', text: 'State is the position and the number of pieces used.' },
    { name: 'AND per piece', text: 'Track the running AND of a piece and cut when it equals the target.' },
  ],
};
