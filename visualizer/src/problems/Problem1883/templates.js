// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Earliest time by skip count.
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Earliest time by skip count',
  templateName: 'problem1883-main',
  title: 'Minimum Skips to Arrive at Meeting On Time',
  similarProblems: [
    { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'similar_to', pattern: 'best value per number of allowed changes' },
    { number: 1335, title: 'Minimum Difficulty of a Job Schedule', relation: 'general_pattern', pattern: 'DP over positions and a count of choices' },
    { number: 188, title: 'Best Time to Buy and Sell Stock IV', relation: 'general_pattern', pattern: 'DP with a count dimension' },
  ],
  code: python,
  commonChanges: [
    { name: 'Rest rule', text: 'Replace rounding up to hours with another waiting rule.' },
    { name: 'Float care', text: 'Use integers by scaling times to avoid rounding errors.' },
    { name: 'Skip budget', text: 'Stop at the least skip count whose time fits.' },
  ],
  patterns: [
    { name: 'Table of skips', text: 'dp[i][j] is the earliest arrival after road i with j skips.' },
    { name: 'Round up unless skipped', text: 'Without a skip, wait until the next whole hour.' },
    { name: 'Answer by smallest j', text: 'Find the first j where the total time is within limit.' },
  ],
};
