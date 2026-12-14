// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the events by position and sweeps them, keeping the running total and count for each stretch.
import { python } from './algorithm';

const SIMILAR = [
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'sorts endpoints and sweeps them' },
  { number: 253, title: 'Meeting Rooms II', relation: 'similar_to', pattern: 'a sweep over start and end events' },
  { number: 218, title: 'The Skyline Problem', relation: 'similar_to', pattern: 'a sweep over sorted events that tracks active heights' },
];

export const template = {
  category: 'Sweep line',
  pattern: 'Sort events and sweep',
  templateName: 'sorted-events-sweep',
  title: 'Average height of buildings in each segment',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Max instead', text: 'Track the maximum over the segment instead of the average.' },
    { name: 'Different segments', text: 'Use other endpoints; the sweep is the same.' },
    { name: 'Coordinates', text: 'Compress the coordinates before the sweep.' },
  ],
  patterns: [
    { name: 'Events in order', text: 'Sorting events lets the sweep see each change once.' },
    { name: 'Running total', text: 'The total and count carry across each stretch.' },
    { name: 'Segments between events', text: 'Each stretch between two events gets one answer.' },
  ],
};
