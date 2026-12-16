// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Subset sum DP',
  templateName: 'approach-subset-sum-dp',
  title: 'Find the Sum of the Power of All Subsequences',
  similarProblems: [
    { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'subset sum DP over values' },
    { number: 494, title: 'Target Sum', relation: 'similar_to', pattern: 'count ways to reach a target' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Other weight', text: 'Change the factor applied to each subset, and the DP table is unchanged.' },
    { name: 'Modulus', text: 'Keep every count modulo a large prime to avoid overflow.' },
  ],
  patterns: [
    { name: 'Count by size', text: 'Track how many ways each sum can be reached.' },
    { name: 'Weight the leftovers', text: 'Multiply by 2 to the power of the elements outside the chosen set.' },
  ],
};
