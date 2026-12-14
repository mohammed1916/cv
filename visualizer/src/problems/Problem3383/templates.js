// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Transitive closure',
  templateName: 'problem3383-main',
  title: 'Minimum Runes to Add to Cast Spell',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Compute which spells can reach which, then choose the runes that make each unreachable one reachable.' },
  ],
  patterns: [
    { name: 'Transitive closure', text: 'Compute which spells can reach which, then choose the runes that make each unreachable one reachable.' },
  ],
};
