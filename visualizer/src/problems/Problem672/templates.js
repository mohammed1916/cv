// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Reachable states.
import { python } from './algorithm';

const SIMILAR = [
  { number: 319, title: 'Bulb Switcher', relation: 'similar_to', pattern: 'a bulb toggling puzzle' },
  { number: 1375, title: 'Number of Times Binary String Is Prefix-Aligned', relation: 'similar_to', pattern: 'a bulb switching sequence over positions' },
  { number: 1529, title: 'Minimum Suffix Flips', relation: 'similar_to', pattern: 'flips bits with grouped operations' },
];

export const template = {
  category: 'Math',
  pattern: 'Reachable states',
  templateName: 'reachable-states-set',
  title: 'Bulb Switcher II',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'More buttons', text: 'Add another flip pattern to the button list.' },
    { name: 'Closed form', text: 'For large inputs, count by case: few bulbs or few presses.' },
  ],
  patterns: [
    { name: 'Repeat cancels', text: 'Pressing a button twice undoes it.' },
    { name: 'Distinct states', text: 'A set of states removes repeated outcomes.' },
  ],
};
