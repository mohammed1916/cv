// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Sort by slack.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Sort by slack',
  templateName: 'minimum-initial-energy-to-finish-tasks',
  title: 'Minimum Initial Energy to Finish Tasks',
  similarProblems: [
    { number: 630, title: 'Course Schedule III', relation: 'similar_to', pattern: 'greedy ordering by a deadline-like key' },
    { number: 1029, title: 'Two City Scheduling', relation: 'general_pattern', pattern: 'sort by the difference of two costs' },
    { number: 435, title: 'Non-overlapping Intervals', relation: 'general_pattern', pattern: 'sort by one key, then take items greedily' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different key', text: 'Sort by actual cost or by minimum alone to see why slack is the right key.' },
    { name: 'Reverse', text: 'Process in reverse order and build up the required energy.' },
    { name: 'Limit', text: 'If the tasks have a total budget, stop adding energy when it runs out.' },
  ],
  patterns: [
    { name: 'Sort by minimum minus actual', text: 'Tasks with the biggest gap between requirement and cost come first.' },
    { name: 'Track energy', text: 'Keep current required energy as the larger of the task minimum and the running need.' },
    { name: 'Answer is the start need', text: 'The answer is the energy needed before the first task.' },
  ],
};
