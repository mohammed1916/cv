// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Dynamic programming over walls',
  templateName: 'approach-dynamic-programming-over-walls',
  title: 'Painting the Walls',
  similarProblems: [
    { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'minimum cost to reach an exact or covering total' },
    { number: 474, title: 'Ones and Zeroes', relation: 'similar_to', pattern: '0/1 knapsack where each item is used at most once' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Free helper limit', text: 'If a free worker needs a cap on how many walls it paints, cap the covered count in the table.' },
    { name: 'Maximise instead', text: 'Choose the most valuable set under a time budget by swapping min for max in the table.' },
  ],
  patterns: [
    { name: 'Paid wall covers extra', text: 'Taking one paid wall covers itself plus time[i] free walls, so its weight is time[i] + 1.' },
    { name: 'Knapsack over covered walls', text: 'The table stores the cheapest cost to cover each count of walls, capped at the total number.' },
    { name: 'Each wall once', text: 'Iterate the count from high to low (or use a fresh row) so a wall is never paid for twice.' },
  ],
};
