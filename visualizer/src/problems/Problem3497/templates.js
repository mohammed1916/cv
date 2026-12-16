import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Database",
  pattern: "Database approach",
  templateName: "analyze-subscription-conversion",
  title: "Analyze Subscription Conversion",
  similarProblems: [
    { number: 1141, title: 'User Activity for the Past 30 Days I', relation: 'similar_to', pattern: 'group activity rows per user' },
    { number: 550, title: 'Game Play Analysis IV', relation: 'similar_to', pattern: 'compare each user\'s first event with later ones' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different order', text: 'Change which activity must come first in the comparison.' },
    { name: 'Rounding', text: 'Round after averaging per user, not per row.' },
    { name: 'Window limit', text: 'Add a date limit when conversion must happen within a number of days.' },
  ],
  patterns: [{ name: "Analyze Subscription Conversion", text: "Teaching variant: a user converts when a paid activity row falls after the first free-trial row. For converted users, average the trial and paid durations per user, rounded to two decimals." }],
};
