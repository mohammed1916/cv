// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the current champion and a win count; each challenger either takes over or adds a win, until the count reaches k.
import { python } from './algorithm';

const SIMILAR = [
  { number: 239, title: 'Sliding Window Maximum', relation: 'similar_to', pattern: 'tracks the current leader across a sequence' },
  { number: 496, title: 'Next Greater Element I', relation: 'similar_to', pattern: 'compares each value with the current best' },
  { number: 503, title: 'Next Greater Element II', relation: 'similar_to', pattern: 'a running comparison over a circular sequence' },
];

export const template = {
  category: 'Simulation',
  pattern: 'Champion with a win streak',
  templateName: 'champion-streak-simulation',
  title: 'Find the winner of an array game',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Circular', text: 'Use the same rule over a rotating queue.' },
    { name: 'Stop at the maximum', text: 'Return early when the maximum value becomes champion.' },
    { name: 'Different win rule', text: 'Change the comparison that decides a duel.' },
  ],
  patterns: [
    { name: 'Streak decides', text: 'The champion is the first to win k duels in a row.' },
    { name: 'Losers go to the back', text: 'Each loser moves behind the others, which keeps the order stable.' },
    { name: 'Maximum ends it', text: 'A champion that holds the maximum can never lose, so the streak is bounded.' },
  ],
};
