// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts subarrays with a bounded maximum by subtracting two counts, each taken over runs of allowed values.
import { python } from './algorithm';

const SIMILAR = [
  { number: 907, title: 'Sum of Subarray Minimums', relation: 'similar_to', pattern: 'counts subarrays by their extreme value, using the last place an item is in range' },
  { number: 84, title: 'Largest Rectangle in Histogram', relation: 'similar_to', pattern: 'uses the last boundary that stops a run, as the bad marker does here' },
  { number: 713, title: 'Subarray Product Less Than K', relation: 'similar_to', pattern: 'counts the subarrays that end at each position inside a valid window' },
];

export const template = {
  category: 'Counting subarrays',
  pattern: 'Difference of bounded counts',
  templateName: 'bounded-count-difference',
  title: 'Number of subarrays with bounded maximum',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Minimum bound', text: 'Count with the minimum in range instead; the subtraction of two counts is the same idea.' },
    { name: 'Sum instead of maximum', text: 'Replace the maximum test with a different aggregate that is monotone along a subarray.' },
    { name: 'Exact count', text: 'Count subarrays with a value exactly, by subtracting the count at most that value from the count at most one less.' },
  ],
  patterns: [
    { name: 'At most minus below', text: 'Subarrays whose maximum is in range are those at most right minus those at most left minus one.' },
    { name: 'Runs of allowed values', text: 'Each run of values under the bound contributes the count of its subarrays.' },
    { name: 'One pass', text: 'Each end position adds its count once, so the scan is linear.' },
  ],
};
