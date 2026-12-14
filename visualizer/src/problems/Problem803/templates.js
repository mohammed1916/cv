// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Reverse time with union-find',
  templateName: 'problem803-main',
  title: 'Bricks Falling When Hit',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Remove all hit bricks first, then add them back in reverse order; each restored brick joins the component attached to the roof, and the gain is the change in its size.' },
  ],
  patterns: [
    { name: 'Reverse time with union-find', text: 'Remove all hit bricks first, then add them back in reverse order; each restored brick joins the component attached to the roof, and the gain is the change in its size.' },
  ],
};
