// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Frequency grouping with combinations',
  templateName: 'approach-frequency-grouping-with-combinations',
  title: 'Count K-Subsequences of a String With Maximum Beauty',
  similarProblems: [
    { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'rank values by frequency and take the top k' },
    { number: 451, title: 'Sort Characters By Frequency', relation: 'similar_to', pattern: 'count characters, then order by count' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Fewer distinct letters', text: 'If fewer than k distinct letters exist, no valid choice exists and the answer is zero.' },
    { name: 'Different modulus', text: 'Reduce every product and combination count by the new modulus instead.' },
  ],
  patterns: [
    { name: 'Group by count', text: 'Letters with equal counts are interchangeable, so work group by group from the largest count.' },
    { name: 'Take whole groups first', text: 'Groups fully inside the top k each contribute their count to the product.' },
    { name: 'Choose within the boundary group', text: 'The group that is only partly taken contributes a combination count of choosing that many letters from it.' },
  ],
};
