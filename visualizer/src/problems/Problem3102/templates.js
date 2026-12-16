// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Rotate coordinates and track extremes',
  templateName: 'approach-rotate-coordinates-and-track-extremes',
  title: 'Minimize Manhattan Distances',
  similarProblems: [
    { number: 1131, title: 'Maximum of Absolute Value Expression', relation: 'similar_to', pattern: 'rotate coordinates to turn distance into extremes' },
    { number: 1584, title: 'Min Cost to Connect All Points', relation: 'similar_to', pattern: 'Manhattan distances between points' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Other distance', text: 'With Euclidean distance the rotation no longer applies.' },
    { name: 'Remove two points', text: 'Keep three extremes per list instead of two.' },
  ],
  patterns: [
    { name: 'Rotate', text: 'Use x+y and x-y.' },
    { name: 'Extremes', text: 'Distance is the larger spread; removing a point needs only the first two extremes of each list.' },
  ],
};
