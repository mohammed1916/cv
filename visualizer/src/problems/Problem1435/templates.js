// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts each item into a fixed bin, keeping every bin in range even when it has no items.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1854, title: 'Maximum Population Year', relation: 'similar_to', pattern: 'adds a count to each bin across a range' },
  { number: 1109, title: 'Corporate Flight Bookings', relation: 'similar_to', pattern: 'counts over fixed positions from a list of ranges' },
  { number: 1094, title: 'Car Pooling', relation: 'similar_to', pattern: 'adds and removes counts over positions' },
];

export const template = {
  category: 'Counting and bins',
  pattern: 'Bin with conditional counts',
  templateName: 'bin-counts-keep-empty',
  title: 'Count sessions by duration bins',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different bin width', text: 'Change the bin edges; the count per bin is unchanged.' },
    { name: 'Drop empty bins', text: 'Filter the zero bins out at the end when they are not wanted.' },
    { name: 'Weighted counts', text: 'Add a weight instead of one for each item.' },
  ],
  patterns: [
    { name: 'Fixed bins', text: 'Every bin exists even with no items, so the output has a fixed shape.' },
    { name: 'One pass', text: 'Each item increments one bin.' },
    { name: 'Condition per bin', text: 'A bin counts only the items that meet its condition.' },
  ],
};
