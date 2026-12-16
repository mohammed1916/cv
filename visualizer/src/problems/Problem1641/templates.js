// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Counting table by last letter.
import { python } from './algorithm';

const SIMILAR = [
  { number: 62, title: "Unique Paths", relation: 'similar_to', pattern: "table filled from earlier cells" },
  { number: 1220, title: "Count Vowels Permutation", relation: 'similar_to', pattern: "counts by last vowel" },
];

export const template = {
  category: "Dynamic Programming",
  pattern: "Counting table by last letter",
  templateName: 'problem1641-main',
  title: "Count Sorted Vowel Strings",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Transitions", text: "Change allowed next vowels to match a different rule." },
    { name: "Closed form", text: "The same count is a combination C(n + 4, 4)." },
  ],
  patterns: [
    { name: "Row from previous row", text: "Each length builds on the one before." },
    { name: "Prefix sums over letters", text: "A cell adds all earlier vowels." },
  ],
};
