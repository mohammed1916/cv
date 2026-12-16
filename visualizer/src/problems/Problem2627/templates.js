// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

const SIMILAR = [
  { number: 2676, title: 'Throttle', relation: 'similar_to', pattern: 'timers that limit how often a function runs' },
  { number: 2637, title: 'Promise Time Limit', relation: 'general_pattern', pattern: 'timers racing a result' },
];

export const template = {
  category: "JavaScript",
  pattern: "Reset a timer on each call",
  templateName: "debounce",
  title: "Debounce",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Leading edge', text: 'A leading debounce runs the first call and ignores the rest of the burst.' },
    { name: 'Throttle', text: 'A throttle limits the rate instead of waiting for quiet.' },
  ],
  patterns: [
    { name: 'Reset the timer', text: 'Each call cancels the pending run and sets a new one.' },
    { name: 'One run', text: 'After a quiet period, the last call runs once.' },
  ],
};
