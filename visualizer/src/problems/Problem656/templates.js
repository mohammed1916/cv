// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a cheapest-predecessor table; the stored parent lets the path be rebuilt from the end.
import { python } from './algorithm';

const SIMILAR = [
  { number: 746, title: 'Min Cost Climbing Stairs', relation: 'similar_to', pattern: 'a cost table where each cell takes the cheapest previous step' },
  { number: 198, title: 'House Robber', relation: 'similar_to', pattern: 'a one-dimensional table with a choice at each position' },
  { number: 931, title: 'Minimum Falling Path Sum', relation: 'variation_of', pattern: 'a cheapest-predecessor table over rows' },
];

export const template = {
  category: 'Dynamic programming',
  pattern: 'Cheapest path with lexicographic tie break',
  templateName: 'cheapest-path-backtrack',
  title: 'Coin path',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other step sizes', text: 'Allow other jumps by checking each allowed previous index.' },
    { name: 'Count of paths', text: 'Count the cheapest paths instead of returning one.' },
    { name: 'Print the path', text: 'Keep a parent index so the chosen path can be rebuilt.' },
  ],
  patterns: [
    { name: 'Cheapest previous cell', text: 'Each cell adds its own cost to the cheapest reachable cell before it.' },
    { name: 'Ties choose smaller index', text: 'When costs tie, the smaller index keeps the path lexicographically smallest.' },
    { name: 'Walk back from the end', text: 'The path is rebuilt from the last cell by following the stored parents.' },
  ],
};
