// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { meta } from './meta';
import { python } from './algorithm';

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Fill the open bits below the top bit',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 201, title: 'Bitwise AND of Numbers Range', relation: 'similar_to', pattern: 'bitwise reasoning over a number range' },
    { number: 1009, title: 'Complement of Base 10 Integer', relation: 'similar_to', pattern: 'fill the open bits of a number' },
  ],
  code: python,
  commonChanges: [
    { name: 'Smaller than or equal', text: 'Allow x equal to n by dropping the strictness.' },
    { name: 'Other operator', text: 'For XOR zero the answer is n itself, so the rule changes completely.' },
  ],
  patterns: [
    { name: 'Top bit', text: 'Find the highest set bit of n.' },
    { name: 'Fill the gaps', text: 'Set every open bit below it to get the largest valid number.' },
  ],
};
