// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is counting over gaps: the ones must split into three equal groups, and each cut can fall in a gap between groups.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1422, title: 'Maximum Score After Splitting a String', relation: 'similar_to', pattern: 'scan the split point across the string and keep running counts on each side' },
  { number: 1513, title: 'Number of Substrings Containing All Three Characters', relation: 'similar_to', pattern: 'count valid choices from the gap before the current position, using the last seen positions' },
];

export const template = {
  category: 'Prefix Sums',
  pattern: 'Positions of ones, then gap counting',
  templateName: 'gap-count-between-groups',
  title: 'Ways to split a binary string into three equal parts',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'No ones', text: 'An all-zero string has many valid splits, so the answer is the number of ways to place two cuts among the zeros, reported modulo a large prime.' },
    { name: 'Uneven count', text: 'If the total number of ones is not divisible by three, no split exists and the answer is zero.' },
    { name: 'Large input', text: 'The result can be large, so the product of the two gap counts is taken modulo a fixed prime.' },
  ],
  patterns: [
    { name: 'Group the ones', text: 'Three equal parts each hold a third of the ones, so the ones are grouped in threes from the left.' },
    { name: 'Cuts live in gaps', text: 'A cut can move anywhere in the zeros between two groups, so its choices equal the number of zeros in that gap plus one.' },
    { name: 'Multiply independent choices', text: 'The two cuts are independent once the groups are fixed, so their counts multiply.' },
  ],
};
