// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template fixes each middle soldier and counts the soldiers on each side that are smaller or larger, then combines the counts.
import { python } from './algorithm';

const SIMILAR = [
  { number: 2367, title: 'Number of Arithmetic Triplets', relation: 'similar_to', pattern: 'fixes a middle value and checks its neighbours in a sequence' },
  { number: 2444, title: 'Count Subarrays With Fixed Bounds', relation: 'similar_to', pattern: 'counts valid choices for each position from its neighbours' },
  { number: 2302, title: 'Count Subarrays With Score Less Than K', relation: 'similar_to', pattern: 'counts subarrays by a running quantity' },
];

export const template = {
  category: 'Counting triples',
  pattern: 'Middle element counting',
  templateName: 'middle-element-triple-count',
  title: 'Count number of teams',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Longer patterns', text: 'Count increasing or decreasing runs of four with the same fixed middle idea.' },
    { name: 'Different order', text: 'Compare with a different relation between the three values.' },
    { name: 'Quadratic version', text: 'Count with a nested loop on the middle pair when the input is small.' },
  ],
  patterns: [
    { name: 'Fix the middle', text: 'Fixing the middle soldier lets each side be counted on its own.' },
    { name: 'Left and right counts', text: 'For each middle, the teams are the smaller-left times larger-right plus the reverse.' },
    { name: 'Quadratic work', text: 'Each middle is visited once, with a scan of each side.' },
  ],
};
