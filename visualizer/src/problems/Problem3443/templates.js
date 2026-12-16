// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Track each corner direction',
  templateName: 'problem3443-main',
  title: 'Maximum Manhattan Distance After K Changes',
  similarProblems: [
    { number: 657, title: 'Robot Return to Origin', relation: 'similar_to', pattern: 'walk the moves and track the position' },
    { number: 2833, title: 'Furthest Point From Origin', relation: 'similar_to', pattern: 'wildcard moves are turned in the best direction' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different distance', text: 'For Chebyshev distance, use different corner pairs.' },
    { name: 'Number of changes', text: 'Spending changes only helps while moves point away from the corner.' },
    { name: 'Prefix only', text: 'The best distance can be checked at every prefix, not only at the end.' },
  ],
  patterns: [
    { name: 'Track each corner direction', text: 'For each of the four diagonal directions, spend changes greedily and track the best distance.' },
  ],
};
