// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a constant-size case check on the last few segments of the path.
import { python } from './algorithm';

const SIMILAR = [
  { number: 149, title: 'Max Points on a Line', relation: 'similar_to', pattern: 'a geometric check over pairs of points' },
  { number: 223, title: 'Rectangle Area', relation: 'similar_to', pattern: 'interval overlap in two axes' },
  { number: 836, title: 'Rectangle Overlap', relation: 'similar_to', pattern: 'overlap test on coordinate ranges' },
];

export const template = {
  category: 'Geometry',
  pattern: 'Case analysis on path crossing',
  templateName: 'path-crossing-cases',
  title: 'Self crossing',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other direction set', text: 'Handle the same case analysis for the segment pattern with a different turning direction.' },
    { name: 'Brute force check', text: 'Test every pair of segments; simpler and fine for small inputs.' },
    { name: 'Coordinates', text: 'Track positions and check segment intersection directly.' },
  ],
  patterns: [
    { name: 'Three segment rule', text: 'A crossing happens when the current segment reaches back across the segment two steps earlier.' },
    { name: 'Four and five rules', text: 'Other cases cover a segment meeting the one three steps earlier, or a tight spiral that closes.' },
    { name: 'Only recent segments', text: 'Only a few previous segments can be crossed, so the check stays constant per step.' },
  ],
};
