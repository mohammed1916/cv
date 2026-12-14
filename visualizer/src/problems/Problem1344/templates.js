// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is angle from rates: hour and minute hands move at fixed speeds, so the angle is their difference reduced to the smaller side.
import { python } from './algorithm';

const SIMILAR = [
  { number: 7, title: 'Reverse Integer', relation: 'similar_to', pattern: 'digit arithmetic with modular steps' },
  { number: 1518, title: 'Water Bottles', relation: 'similar_to', pattern: 'repeated division with a remainder' },
  { number: 50, title: 'Pow(x, n)', relation: 'similar_to', pattern: 'a step rule applied to an exponent' },
];

export const template = {
  category: 'Math',
  pattern: 'Angle from rates',
  templateName: 'angle-from-rates',
  title: 'Angle between hands of a clock',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Hour hand offset', text: 'Add the minute fraction to the hour position, since the hour hand moves between numbers.' },
    { name: 'Reflex angle', text: 'Return the larger angle by subtracting the smaller from 360.' },
    { name: 'Rounding', text: 'Keep the result as a float and round only for display.' },
  ],
  patterns: [
    { name: 'Speed per minute', text: 'The minute hand moves six degrees per minute and the hour hand half a degree.' },
    { name: 'Difference then fold', text: 'Take the absolute difference, and if it exceeds 180, use the complement.' },
    { name: 'Avoid drift', text: 'Compute with the total minutes, not with rounded hour numbers.' },
  ],
};
