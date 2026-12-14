// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template finds the first position where a greedy rule must act, then applies the change over one run and stops.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1653, title: 'Minimum Deletions to Make String Balanced', relation: 'similar_to', pattern: 'a left-to-right scan that decides where the first change must be made' },
  { number: 1047, title: 'Remove All Adjacent Duplicates In String', relation: 'similar_to', pattern: 'a single pass where each letter is compared with the one before it' },
];

export const template = {
  category: 'Greedy Strings',
  pattern: 'Change the first run, stop at the boundary',
  templateName: 'first-run-greedy-change',
  title: 'Smallest string after one shift',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different operation', text: 'Change the letter rule; the search for the first position that benefits stays.' },
    { name: 'Return value', text: 'Return the change position, or the length of the changed run.' },
    { name: 'Two operations', text: 'Allow two shifts; a second run is handled by repeating the scan after the first ends.' },
  ],
  patterns: [
    { name: 'Earliest position matters most', text: 'A change at an earlier position dominates any change later, so the first candidate decides.' },
    { name: 'Stop at the boundary', text: 'The run ends at the next a, because changing that letter would make the result larger.' },
    { name: 'Nothing else changes', text: 'Letters outside the run are copied, which keeps the rest of the string as it was.' },
  ],
};
