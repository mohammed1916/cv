// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template memoises the count of routes from each city with each amount of fuel left, so each state is solved once.
import { python } from './algorithm';

const SIMILAR = [
  { number: 70, title: 'Climbing Stairs', relation: 'similar_to', pattern: 'counts ways to reach a state from smaller states' },
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'counts routes over a grid of states' },
  { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'a table over amounts filled from smaller amounts' },
];

export const template = {
  category: 'Dynamic programming on states',
  pattern: 'Memo over city and fuel',
  templateName: 'memo-city-fuel',
  title: 'Count routes with a fuel limit',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Modulo', text: 'Take the count modulo the required prime at each step.' },
    { name: 'Revisits', text: 'Keep the same memo; revisiting a city with more fuel is allowed.' },
    { name: 'Shortest route', text: 'Replace the count with a minimum over routes.' },
  ],
  patterns: [
    { name: 'State is city and fuel', text: 'The number of routes from a state depends only on the city and the fuel left.' },
    { name: 'Memo each state', text: 'Each state is computed once and reused.' },
    { name: 'Count every move', text: 'The route count adds one for each move that fits the fuel.' },
  ],
};
