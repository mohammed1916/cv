// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a count over choices: for each language, count the needy users who already know it, and pick the language with the best count.
import { python } from './algorithm';

const SIMILAR = [
  { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'join items that share a link, then count the connected groups' },
  { number: 1971, title: 'Find if Path Exists in Graph', relation: 'similar_to', pattern: 'a link between two users is enough to connect them, so a shared group decides the answer' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Count the needy users per language, then pick the best one',
  templateName: 'best-single-language-cover',
  title: 'Teach one language to the fewest users',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Several languages', text: 'Each language is scored separately, so adding a language means one more count rather than a new method.' },
    { name: 'Teaching a group', text: 'The cost of a language is the number of needy users who do not know it, so a user who already knows it is not counted.' },
    { name: 'Everyone connected', text: 'If every friendship already shares a language, no one is taught and the answer is zero.' },
  ],
  patterns: [
    { name: 'Only failing links matter', text: 'A friendship with a shared language needs nothing, so only the failing pairs create demand.' },
    { name: 'Count the needy per language', text: 'Each needy user is counted once for each language they lack, which gives a per-language cost.' },
    { name: 'One language is enough', text: 'Teaching a single language to the needy group is optimal here, so the answer is the smallest of the per-language costs.' },
  ],
};
