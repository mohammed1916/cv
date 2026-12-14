// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses a bitmask of covered points, and extends the cover one edge at a time with the cheapest cost.
import { python } from './algorithm';

const SIMILAR = [
  { number: 847, title: 'Shortest Path Visiting All Nodes', relation: 'similar_to', pattern: 'a bitmask of visited items in a search' },
  { number: 698, title: 'Partition to K Equal Sum Subsets', relation: 'similar_to', pattern: 'a bitmask of used items in a search' },
  { number: 1723, title: 'Find Minimum Time to Finish All Jobs', relation: 'similar_to', pattern: 'assigns items to groups with a bitmask state' },
];

export const template = {
  category: 'Bitmask DP',
  pattern: 'Bitmask DP over covered points',
  templateName: 'bitmask-cover-cost',
  title: 'Connecting two groups of points',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Larger groups', text: 'Only the mask size changes; the transitions stay the same.' },
    { name: 'Other cost', text: 'Change the edge cost function; the mask logic is unchanged.' },
    { name: 'Return edges', text: 'Store the chosen edge at each state to list the links.' },
  ],
  patterns: [
    { name: 'Mask is the cover', text: 'A bit for each point on the second side records whether it is linked.' },
    { name: 'Every point linked', text: 'The answer is the cost of the state with every point of the first side linked and every second-side point covered.' },
    { name: 'Exponential in one side', text: 'The mask grows with the smaller side, which keeps the table small.' },
  ],
};
