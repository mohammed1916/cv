import { meta } from './meta';
import { python } from './algorithm';

// Template stub for the guided pipeline: this folder's own Python solution. No similar problems are authored yet,
// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 2715, title: 'Timeout Cancellation', relation: 'similar_to', pattern: 'schedule a call and return a way to cancel it' },
    { number: 2725, title: 'Interval Cancellation', relation: 'similar_to', pattern: 'repeat a call on a timer until it is cancelled' },
  ],
  code: python,
  commonChanges: [
    { name: 'Growing delay', text: 'Make the delay grow with each call, such as delay plus period times the count.' },
    { name: 'Stop after a count', text: 'Clear the timer once a number of calls has run.' },
  ],
  patterns: [
    { name: 'Re-arm after each run', text: 'Schedule the next call from inside the previous one, instead of using a native repeating timer.' },
    { name: 'Clear stops the chain', text: 'Clearing sets a flag or cancels the pending call, so no later call is scheduled.' },
  ],
};
