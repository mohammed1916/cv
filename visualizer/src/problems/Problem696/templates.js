// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a pass over runs of equal characters, where each boundary adds the smaller of its two neighbouring runs.
import { python } from './algorithm';

const SIMILAR = [
  { number: 443, title: 'String Compression', relation: 'similar_to', pattern: 'run lengths of repeated characters' },
  { number: 38, title: 'Count and Say', relation: 'similar_to', pattern: 'runs of equal digits read as lengths' },
  { number: 459, title: 'Repeated Substring Pattern', relation: 'similar_to', pattern: 'the structure of repeated blocks in a string' },
];

export const template = {
  category: 'Two pointers',
  pattern: 'Run lengths of equal characters',
  templateName: 'run-length-pairs',
  title: 'Count binary substrings',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other symbols', text: 'Count runs of any two symbols; the run-length rule is the same.' },
    { name: 'Count groups', text: 'Count the groups instead of substrings when the question asks for groups.' },
    { name: 'Window version', text: 'Use a sliding window when the runs are not needed.' },
  ],
  patterns: [
    { name: 'Runs of equal letters', text: 'The string splits into runs; a valid substring uses the end of one run and the start of the next.' },
    { name: 'Take the smaller run', text: 'Each boundary adds the smaller of the two neighbouring runs.' },
    { name: 'One pass', text: 'The previous and current run lengths are enough.' },
  ],
};
