// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a flood fill over one colour region, with a second test that marks the cells on its edge.
import { python } from './algorithm';

const SIMILAR = [
  { number: 733, title: 'Flood Fill', relation: 'variation_of', pattern: 'the same same-colour flood, but every reached cell is recoloured' },
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'a flood over connected cells of one kind, with the component as the unit' },
  { number: 695, title: 'Max Area of Island', relation: 'similar_to', pattern: 'the flood counts the cells of one component' },
];

export const template = {
  category: 'Grid Flood Fill',
  pattern: 'Flood one component, then test its edge',
  templateName: 'flood-component-edge',
  title: 'Recolour a component border',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Border definition', text: 'Count a cell as border only if it touches a different colour, not the grid edge; the flood is the same.' },
    { name: 'Diagonal neighbours', text: 'Use eight neighbours in both the flood and the border test.' },
    { name: 'Return value', text: 'Return the component cells instead of the recoloured grid.' },
  ],
  patterns: [
    { name: 'Component first', text: 'The border is defined against the component, so the component is found before any cell is recoloured.' },
    { name: 'Recolour after the test', text: 'Changing colour during the flood would change the same-colour test, so colours are set only after the border is known.' },
    { name: 'Edge counts as outside', text: 'A missing neighbour is treated like a different colour, so grid edges need no special case.' },
  ],
};
