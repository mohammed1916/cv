// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a dp over positions: each target is solved from smaller positions, either by landing exactly on 2^k - 1 or by overshooting, reversing and backing off.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1197, title: 'Minimum Knight Moves', relation: 'similar_to', pattern: 'a shortest-move count over a grid of positions, where each move is a fixed jump' },
  { number: 139, title: 'Word Break', relation: 'similar_to', pattern: 'dp over prefixes, where each position is built from an earlier, already solved position' },
  { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'fewest operations to reach a total, with the answer for each total reused by larger totals' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'DP over positions with reverse and back-off',
  templateName: 'dp-over-positions-reverse',
  title: 'Race car',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Exact landing', text: 'Targets of the form 2^k - 1 are reached with k accelerations and no reversal.' },
    { name: 'Overshoot and reverse', text: 'Overshooting to 2^k - 1 and coming back costs k + 1 plus the reversal, then the distance is solved as its own subproblem.' },
    { name: 'Back off early', text: 'Reversing one acceleration early and retreating j steps covers the rest with a smaller target.' },
  ],
  patterns: [
    { name: 'Solve smaller first', text: 'Each position uses only earlier, already solved positions, so one table in increasing order is enough.' },
    { name: 'Two plans, take the cheaper', text: 'Every target compares a direct overshoot with a back-off, and keeps the smaller cost.' },
    { name: 'Bit length bounds the search', text: 'The number of turn-around points for a target is about its bit length, so the search stays logarithmic.' },
  ],
};
