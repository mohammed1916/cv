import { meta } from './meta';
import { python } from './algorithm';

// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 462, title: 'Minimum Moves to Equal Array Elements II', relation: 'similar_to', pattern: 'the median gives the cheapest common value' },
    { number: 689, title: 'Maximum Sum of 3 Non-Overlapping Subarrays', relation: 'similar_to', pattern: 'choose non-overlapping windows' },
  ],
  code: python,
  commonChanges: [
    { name: 'One window', text: 'With k = 1, the answer is the cheapest window cost.' },
    { name: 'Different cost', text: 'Change the per-window cost, such as a mean, and reuse the DP.' },
    { name: 'Faster median', text: 'Two heaps or a sorted list update the median in O(log x).' },
  ],
  patterns: [
    { name: 'Window cost', text: 'Slide a window of length x and compute the cost to make it equal around its median.' },
    { name: 'Pick k windows', text: 'A DP over positions and number of windows picks non-overlapping ones with the lowest total.' },
  ],
};
