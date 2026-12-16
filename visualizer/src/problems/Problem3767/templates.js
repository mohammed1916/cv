// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { meta } from './meta';
import { python } from './algorithm';


export const template = {
  category: 'Greedy',
  pattern: 'Start low then upgrade by gain',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 2611, title: 'Mice and Cheese', relation: 'similar_to', pattern: 'sort by the gain from switching' },
    { number: 1029, title: 'Two City Scheduling', relation: 'similar_to', pattern: 'start from one option and switch the best gains' },
  ],
  code: python,
  commonChanges: [
    { name: 'Exactly k', text: 'If exactly k switches are required, stop after k instead of continuing with positive gains.' },
    { name: 'Negative gains', text: 'At least k means extra switches are taken only while the gain stays positive.' },
  ],
  patterns: [
    { name: 'Gain array', text: 'Compute gain = technique 1 minus technique 2 for each task and sort descending.' },
    { name: 'Edge case', text: 'Take the first k even when their gains are negative.' },
  ],
};
