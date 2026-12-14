// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template runs two breadth-first searches on a grid: first the spreading hazard, then the traveler, who may enter a cell only before the hazard reaches it.
import { python } from './algorithm';

const SIMILAR = [
  { number: 994, title: 'Rotting Oranges', relation: 'variation_of', pattern: 'a spreading front from several sources, measured one minute at a time' },
  { number: 2258, title: 'Escape the Spreading Fire', relation: 'variation_of', pattern: 'a fire front and a traveler on a grid, with the traveler allowed only on cells reached before the fire' },
];

export const template = {
  category: 'Grid BFS',
  pattern: 'Spread first, then route under the front',
  templateName: 'spread-then-route',
  title: 'Reach a target before the flood',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different spread speed', text: 'Let the hazard move two cells per minute; the spread loop repeats per minute.' },
    { name: 'Return value', text: 'Return the route itself, by recording the parent of each traveler cell.' },
    { name: 'Several travellers', text: 'Run the route search from each start; the flood times stay shared.' },
  ],
  patterns: [
    { name: 'Compute the hazard first', text: 'The traveler test needs the flood time of each cell, so the flood is fully computed before the route search.' },
    { name: 'Strictly before', text: 'A cell is usable only when the traveler arrives before the flood, which is a strict comparison.' },
    { name: 'Two BFS, one grid', text: 'Both searches are level by level, so each gives shortest times in its own measure.' },
  ],
};
