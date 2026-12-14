// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template floods inward from the border first, then counts what the flood did not reach.
import { python } from './algorithm';

const SIMILAR = [
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'a flood fill over connected land, counting each component once' },
  { number: 130, title: 'Surrounded Regions', relation: 'variation_of', pattern: 'a flood from the border marks the cells that cannot be enclosed, and the rest are converted' },
  { number: 1020, title: 'Number of Enclaves', relation: 'variation_of', pattern: 'a flood from the border removes the land that can reach the edge, then the rest is counted' },
];

export const template = {
  category: 'Grid Flood Fill',
  pattern: 'Flood from the border, count the rest',
  templateName: 'border-flood-then-count',
  title: 'Count enclosed land regions',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Count area instead of islands', text: 'Sum the sizes of the unreached components instead of counting them.' },
    { name: 'Diagonal connectivity', text: 'Use eight neighbours in both the border flood and the count; the order does not change.' },
    { name: 'Return value', text: 'Return the unreached cells, or convert them, using the same flood marks.' },
  ],
  patterns: [
    { name: 'Border cannot be enclosed', text: 'Land on the outer ring can always reach the edge, so the border flood is the first step.' },
    { name: 'Two marks, one grid', text: 'The flood marks reachable land; the counting pass only looks at unmarked land.' },
    { name: 'Each component is counted once', text: 'Every flood from an unmarked cell removes its whole component, so each flood is one count.' },
  ],
};
