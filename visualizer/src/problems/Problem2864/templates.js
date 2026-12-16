// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Put all ones but one at the front, all zeros next, and a single one at the end to keep the number odd.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'single pass with a rule' },
  { number: 1017, title: 'Convert to Base -2', relation: 'similar_to', pattern: 'digit by digit construction' },
  { number: 2309, title: 'Greatest English Letter in Upper and Lower Case', relation: 'similar_to', pattern: 'greedy choice by rule' },
];

const CODE = `ones = s.count('1')
return '1' * (ones - 1) + '0' * (len(s) - ones) + '1'
`;

export const template = {
  category: 'Greedy',
  pattern: 'Ones first, zeros next, one last one',
  templateName: 'odd-binary-greedy',
  title: 'Maximum Odd Binary Number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Ones count', text: 'The count decides the layout.' },
    { name: 'No ones', text: 'The rule needs at least one set bit.' },
    { name: 'Length', text: 'The output keeps the same length.' },
  ],
  patterns: [
    { name: 'Largest first', text: 'Put as many ones at the front as possible.' },
    { name: 'Last bit odd', text: 'Keep a single one at the end.' },
    { name: 'Count, then build', text: 'Count the ones, then build the string.' },
  ],
};
