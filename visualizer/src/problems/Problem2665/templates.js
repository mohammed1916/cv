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
    { number: 2620, title: 'Counter', relation: 'variation_of', pattern: 'a closure keeps a private count between calls' },
    { number: 2666, title: 'Allow One Function Call', relation: 'similar_to', pattern: 'a closure remembers whether it has been called' },
  ],
  code: python,
  commonChanges: [
    { name: 'Step size', text: 'Let increment and decrement move by a chosen step instead of one.' },
    { name: 'Reset target', text: 'Reset to the starting value that was given at creation, not to zero.' },
  ],
  patterns: [
    { name: 'Shared private state', text: 'All returned functions read and write the same captured variable.' },
    { name: 'Remember the start', text: 'Store the initial value separately so reset can restore it after any number of changes.' },
  ],
};
