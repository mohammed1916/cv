// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { meta } from './meta';
import { python } from './algorithm';

export const template = {
  category: 'Geometry',
  pattern: 'Pair test with a fence check',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 3027, title: 'Find the Number of Ways to Place People II', relation: 'variation_of', pattern: 'same pair rule with larger inputs' },
    { number: 939, title: 'Minimum Area Rectangle', relation: 'similar_to', pattern: 'pairs of points define a rectangle that other points may touch' },
  ],
  code: python,
  commonChanges: [
    { name: 'Border points', text: 'If points on the fence edge are allowed, relax the check from strict to inclusive.' },
    { name: 'Large inputs', text: 'Sort by column and sweep to avoid testing every third point, as in 3027.' },
  ],
  patterns: [
    { name: 'Try every ordered pair', text: 'Fix an upper-left point and a lower-right point, then test the fence.' },
    { name: 'Fence test', text: 'No other point may lie inside the rectangle they span.' },
    { name: 'Equal coordinates', text: 'Points that share a row or column need the inclusive test.' },
  ],
};
