// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps a map from each value to its current position, and applies each replacement by updating that map.
import { python } from './algorithm';

const SIMILAR = [
  { number: 448, title: 'Find All Numbers Disappeared in an Array', relation: 'similar_to', pattern: 'uses positions as a map of values' },
  { number: 41, title: 'First Missing Positive', relation: 'similar_to', pattern: 'places values at their home positions' },
  { number: 268, title: 'Missing Number', relation: 'similar_to', pattern: 'uses positions to find values' },
];

export const template = {
  category: 'Arrays and mapping',
  pattern: 'Position map updated per replacement',
  templateName: 'position-map-replace',
  title: 'Replace elements with a map of operations',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Chains', text: 'Follow replacements through a chain of values.' },
    { name: 'Missing values', text: 'Handle values that are not present.' },
    { name: 'Final array', text: 'Build the array from the map at the end.' },
  ],
  patterns: [
    { name: 'Track positions', text: 'A value map lets each replacement update one entry.' },
    { name: 'Update in place', text: 'Each replacement changes only the affected positions.' },
    { name: 'Linear in operations', text: 'Each operation is handled once.' },
  ],
};
