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
    { number: 2715, title: 'Timeout Cancellation', relation: 'similar_to', pattern: 'return a cancel function that stops a scheduled call' },
    { number: 2805, title: 'Custom Interval', relation: 'similar_to', pattern: 'schedule repeated calls and stop them later' },
  ],
  code: python,
  commonChanges: [
    { name: 'Cancel time', text: 'Change the delay after which cancel is called to change how many repeats run.' },
    { name: 'Fire first call at once', text: 'Run the function once immediately before the repeating schedule starts.' },
  ],
  patterns: [
    { name: 'Repeat on a period', text: 'A call fires at every multiple of the period until the cancel time.' },
    { name: 'Cancel is exclusive', text: 'A repeat that would land exactly at or after the cancel moment is not run.' },
  ],
};
