// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a breadth-first search over states, where the state includes one extra bit that limits the moves.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1197, title: 'Minimum Knight Moves', relation: 'similar_to', pattern: 'breadth-first levels count the fewest moves on an unbounded board' },
  { number: 1091, title: 'Shortest Path in Binary Matrix', relation: 'similar_to', pattern: 'a visited set over cells, expanded one level per move' },
  { number: 1926, title: 'Nearest Exit from Entrance in Maze', relation: 'similar_to', pattern: 'a level-by-level search that stops at the first exit found' },
];

export const template = {
  category: 'Graph Search',
  pattern: 'BFS over position and direction state',
  templateName: 'bfs-position-direction',
  title: 'Fewest jumps with a restriction',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different restriction', text: 'Change the extra bit that limits moves; the state gets one more value and the rest is the same.' },
    { name: 'Weighted moves', text: 'Use a weighted search when moves cost different amounts.' },
    { name: 'Return value', text: 'Return the path, by storing the parent state of each visited state.' },
  ],
  patterns: [
    { name: 'The restriction is part of the state', text: 'Two arrivals at the same position with different last moves are different states, so both must be visited.' },
    { name: 'Bound the search', text: 'Positions beyond a limit can be ignored, which keeps the state space finite.' },
    { name: 'First arrival is fewest', text: 'Breadth-first order means the first time a state is reached it has the fewest moves.' },
  ],
};
