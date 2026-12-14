// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'Bottom-up finish times',
  templateName: 'problem3965-main',
  title: 'Finish Time of Tasks I',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Finish leaves after their own duration; each parent finishes from the earliest and latest child finish plus its own duration.' },
  ],
  patterns: [
    { name: 'Bottom-up finish times', text: 'Finish leaves after their own duration; each parent finishes from the earliest and latest child finish plus its own duration.' },
  ],
};
