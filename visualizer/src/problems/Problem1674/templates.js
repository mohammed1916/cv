// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template scores every candidate target with a difference array, so each range update costs constant time.
import { python } from './algorithm';

const SIMILAR = [
  { number: 370, title: 'Range Addition', relation: 'variation_of', pattern: 'a difference array records a range change at its two ends, and a prefix sum applies it' },
  { number: 1109, title: 'Corporate Flight Bookings', relation: 'similar_to', pattern: 'range updates collected in a difference array, then one pass to read the totals' },
  { number: 1094, title: 'Car Pooling', relation: 'similar_to', pattern: 'add at the start of a range and subtract at its end, then scan for the peak' },
];

export const template = {
  category: 'Difference Arrays',
  pattern: 'Score every candidate with range updates',
  templateName: 'difference-array-candidates',
  title: 'Cheapest common target sum',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different cost', text: 'Change the cost per pair; each pair still adds a piecewise constant curve.' },
    { name: 'More candidates', text: 'Widen the candidate range; the scan length grows linearly with it.' },
    { name: 'Return value', text: 'Return the cost curve itself, or the set of cheapest targets.' },
  ],
  patterns: [
    { name: 'Costs are piecewise constant', text: 'Each pair changes its cost only at a few breakpoints, so updates fit in a difference array.' },
    { name: 'Running sum gives the total', text: 'One prefix pass turns the difference array into the cost of every target.' },
    { name: 'Breakpoints are sums', text: 'The breakpoints are the two values of a pair and their sums, so the update positions are computed directly.' },
  ],
};
