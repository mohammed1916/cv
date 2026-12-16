import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Backtracking",
  pattern: "Backtracking approach",
  templateName: "count-the-number-of-computer-unlocking-permutations",
  title: "Count the Number of Computer Unlocking Permutations",
  similarProblems: [
    { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'count orderings' },
    { number: 1916, title: 'Count Ways to Build Rooms in an Ant Colony', relation: 'similar_to', pattern: 'count valid orders under a precedence rule' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different first rule', text: 'If another computer could start, count how many are minimal.' },
    { name: 'Modulus', text: 'Take the factorial under the modulus.' },
    { name: 'No zero case', text: 'If computer 0 is not strictly smallest, the count is 0.' },
  ],
  patterns: [{ name: "Count the Number of Computer Unlocking Permutations", text: "Computer 0 can unlock everything only if it has the strictly smallest complexity, and then every order starting at 0 works." }],
};
