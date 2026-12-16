import { meta } from './meta';
import { python } from './algorithm';

// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 3376, title: 'Minimum Time to Break Locks I', relation: 'similar_to', pattern: 'same energy rule with a smaller number of locks' },
    { number: 1665, title: 'Minimum Initial Energy to Finish Tasks', relation: 'similar_to', pattern: 'the order of tasks changes the total' },
  ],
  code: python,
  commonChanges: [
    { name: 'Smaller input', text: 'For few locks, bitmask DP over the broken set replaces the matching.' },
    { name: 'Different growth', text: 'If energy grows by a step other than 1, each cost uses ceil(strength / new rate).' },
    { name: 'Reset rule', text: 'If energy did not reset, the cost to break a lock would depend on the earlier ones.' },
  ],
  patterns: [
    { name: 'Cost table', text: 'Each lock and each position X has a cost of ceil(strength / X).' },
    { name: 'Assignment', text: 'Each lock takes exactly one position, so the best total is a minimum-cost matching.' },
  ],
};
