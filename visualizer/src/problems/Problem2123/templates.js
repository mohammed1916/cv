// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Bipartite matching on adjacent ones.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Bipartite matching on adjacent ones',
  templateName: 'problem2123-main',
  title: 'Minimum Operations to Remove Adjacent Ones in Matrix',
  similarProblems: [
    { number: 1349, title: 'Maximum Students Taking Exam', relation: 'similar_to', pattern: 'maximum independent set found with matching' },
    { number: 785, title: 'Is Graph Bipartite?', relation: 'general_pattern', pattern: 'colour a grid or graph in two classes' },
  ],
  code: python,
  commonChanges: [
    { name: 'Eight neighbours', text: 'The conflict graph is no longer bipartite and needs a different approach.' },
    { name: 'Weights', text: 'Use minimum-weight vertex cover for different costs.' },
    { name: 'Large grid', text: 'Use Hopcroft-Karp for faster matching.' },
  ],
  patterns: [
    { name: 'Chessboard colouring', text: 'Cells of the same colour never touch by an edge.' },
    { name: 'Matching size', text: 'The smallest number of removals equals the maximum matching.' },
    { name: 'Augmenting paths', text: 'Find a matching with repeated augmenting path searches.' },
  ],
};
