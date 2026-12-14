// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a greedy build from the smallest value, skipping any value whose partner is already chosen.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a partner is looked up for each value, so a pair summing to a target is never taken twice' },
  { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'the smallest usable items are taken first, because each one leaves the most room' },
  { number: 646, title: 'Maximum Length of Pair Chain', relation: 'similar_to', pattern: 'a greedy choice in sorted order that keeps the next option open' },
];

export const template = {
  category: 'Greedy with a Forbidden Partner',
  pattern: 'Smallest first, skip the partner of a chosen value',
  templateName: 'greedy-skip-partner',
  title: 'Smallest sum avoiding a target pair',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different forbidden sum', text: 'Change the target; the partner test stays the same.' },
    { name: 'Largest instead', text: 'Build from the largest value down when the goal is the largest sum.' },
    { name: 'Return value', text: 'Return the array itself, not only its sum.' },
  ],
  patterns: [
    { name: 'Smallest choices first', text: 'Each value taken is the smallest allowed, which keeps the total as low as possible.' },
    { name: 'Partner check before taking', text: 'A value is skipped when its partner is already chosen, so no forbidden pair forms.' },
    { name: 'Half the target', text: 'The value equal to half the target can be used at most once, since values are distinct.' },
  ],
};
