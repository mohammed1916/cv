// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Peel leaves without coins',
  templateName: 'problem2603-main',
  title: 'Collect Coins in a Tree',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Repeatedly remove leaves that have no coin, then trim two more layers; the remaining edges are walked twice.' },
  ],
  patterns: [
    { name: 'Peel leaves without coins', text: 'Repeatedly remove leaves that have no coin, then trim two more layers; the remaining edges are walked twice.' },
  ],
};
