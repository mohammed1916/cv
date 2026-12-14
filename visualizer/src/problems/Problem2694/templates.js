// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template keeps an ordered list of callbacks per name, appends on subscribe, and calls them in order on emit.
import { python } from './algorithm';

const SIMILAR = [
  { number: 2695, title: 'Array Wrapper', relation: 'similar_to', pattern: 'a wrapped object whose operations read and update one stored list' },
  { number: 1472, title: 'Design Browser History', relation: 'similar_to', pattern: 'a stored sequence with operations that move through it and update its current position' },
];

export const template = {
  category: 'Design',
  pattern: 'Map of ordered callback lists',
  templateName: 'named-callback-lists',
  title: 'Event emitter with unsubscribe',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Once listeners', text: 'Remove a listener after its first call; the emit loop changes only by a removal.' },
    { name: 'Return value', text: 'Return the results of each call, collected in order.' },
    { name: 'Wildcard events', text: 'Call listeners registered on a pattern as well as the exact name.' },
  ],
  patterns: [
    { name: 'Lists keep order', text: 'Listeners are kept in subscription order, so emit calls them in that order.' },
    { name: 'Unsubscribe by handle', text: 'The handle identifies one subscription, so removing it leaves other listeners of the same function in place.' },
    { name: 'Emit without a name', text: 'An event with no listeners is a no-op, so emitting an unknown name is safe.' },
  ],
};
