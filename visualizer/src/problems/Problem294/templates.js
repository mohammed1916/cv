// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a two-player game search: a position wins when some move leaves the opponent in a losing position, and answers are memoised.
import { python } from './algorithm';

const SIMILAR = [
  { number: 293, title: 'Flip Game', relation: 'variation_of', pattern: 'the same flip move, but the question is only whether one move exists' },
  { number: 375, title: 'Guess Number Higher or Lower II', relation: 'similar_to', pattern: 'a minimax over choices, with each sub-range answer stored once' },
  { number: 877, title: 'Stone Game', relation: 'similar_to', pattern: 'decides a two-player game by comparing what each player can force' },
];

export const template = {
  category: 'Game theory',
  pattern: 'Win by a losing-state search with memo',
  templateName: 'game-tree-memo-win',
  title: 'Flip game II',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different move', text: 'Change which substrings a move may flip; the winning test and the memo stay the same.' },
    { name: 'Count winning moves', text: 'Return the number of moves that win instead of a yes or no answer.' },
    { name: 'Scores', text: 'Replace the win or lose value with a score and take the best score for the current player.' },
  ],
  patterns: [
    { name: 'Win needs one losing reply', text: 'A position is winning when some move leaves the opponent in a losing position.' },
    { name: 'Memo by state', text: 'Equal strings are the same position, so each answer is stored once.' },
    { name: 'Exhaustive but bounded', text: 'Every reachable position is visited at most once, so the work is bounded by the number of reachable states.' },
  ],
};
