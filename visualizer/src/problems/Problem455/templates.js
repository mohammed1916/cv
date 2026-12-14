// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts both lists, then gives each demanding item the smallest resource that meets it, using two pointers.
import { python } from './algorithm';

const SIMILAR = [
  { number: 881, title: 'Boats to Save People', relation: 'similar_to', pattern: 'sorts, then pairs the heaviest item with the lightest that still fits' },
  { number: 2410, title: 'Maximum Matching of Players With Trainers', relation: 'variation_of', pattern: 'the same sorted two-pointer match, with the ability at least the requirement' },
  { number: 135, title: 'Candy', relation: 'similar_to', pattern: 'a greedy rule on a sorted or ordered list of demands' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Sort both, match the smallest sufficient',
  templateName: 'sort-both-two-pointer-match',
  title: 'Assign cookies',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Multiple cookies per child', text: 'When a child may take several cookies, change the pointer step to add the sizes until the need is met.' },
    { name: 'Maximise total size', text: 'Give the largest cookie that still fits, instead of the smallest, when the score is the total size.' },
    { name: 'Unsorted input', text: 'Sort both inputs first; the scan itself is unchanged.' },
  ],
  patterns: [
    { name: 'Least demanding first', text: 'Serving the least demanding child first with the smallest sufficient cookie keeps the largest cookies for later children.' },
    { name: 'Skip the useless', text: 'A cookie too small for the current child cannot satisfy any later child, so it is passed over.' },
    { name: 'Two pointers', text: 'Both lists move forward once, so the scan costs linear time after the sorts.' },
  ],
};
