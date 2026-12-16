// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Hash Table',
  pattern: 'Count up from the average',
  templateName: "smallest-absent-positive-greater-than-average",
  title: "Smallest Absent Positive Greater Than Average",
  similarProblems: [
    { number: 41, title: 'First Missing Positive', relation: 'similar_to', pattern: 'find the smallest absent value' },
    { number: 268, title: 'Missing Number', relation: 'similar_to', pattern: 'find the value absent from a list' },
    { number: 448, title: 'Find All Numbers Disappeared in an Array', relation: 'similar_to', pattern: 'absent values from a set' },
  ],
  code: python,
  commonChanges: [
    { name: 'Start point', text: 'Start from the floor of the average plus one, because the answer must be strictly above the average.' },
    { name: 'Largest instead', text: 'To find the absent value just below the average, count down instead of up.' },
  ],
  patterns: [
    { name: 'Set of present values', text: 'A set makes each membership check constant time.' },
    { name: 'Edge case', text: 'Negative or zero averages still start at 1 if positive integers are required.' },
  ],
};
