// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the layered DP: the state is (house, neighbourhood count, colour), and each house extends or restarts the count.
import { python } from './algorithm';

const SIMILAR = [
  { number: 256, title: 'Paint House', relation: 'similar_to', pattern: 'each house picks a colour that differs from its neighbour, with the running cost kept per last colour' },
  { number: 265, title: 'Paint House II', relation: 'variation_of', pattern: 'the same per-house recurrence with many colours, keeping only the best and second-best previous costs' },
  { number: 1335, title: 'Minimum Difficulty of a Job Schedule', relation: 'similar_to', pattern: 'split a sequence into a fixed number of contiguous groups and keep the cheapest total for each group count' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Layered DP over groups and last colour',
  templateName: 'layered-group-dp',
  title: 'Paint houses into a target number of neighbourhoods',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Pre-painted houses', text: 'A house with a fixed colour allows only that colour, so its cost row is skipped for every other colour.' },
    { name: 'Target count', text: 'The count dimension runs up to the target; states beyond the target are never needed and can be dropped.' },
    { name: 'Impossible target', text: 'When no state reaches the target after the last house, the answer is reported as no valid painting.' },
  ],
  patterns: [
    { name: 'Same colour keeps the group', text: 'Painting the house with its left neighbour colour does not start a new neighbourhood, so the count stays the same.' },
    { name: 'New colour starts a group', text: 'Any other colour adds one to the count, which is why the table is indexed by the count as well as the colour.' },
    { name: 'Keep the cheapest per state', text: 'Each (count, colour) cell stores only the lowest cost, so the table size is bounded by target times colours.' },
  ],
};
