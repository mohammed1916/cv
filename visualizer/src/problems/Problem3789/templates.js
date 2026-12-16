// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Test only a few combined counts',
  templateName: "minimum-cost-to-acquire-required-items",
  title: "Minimum Cost to Acquire Required Items",
  similarProblems: [
    { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'choose counts of options to reach a requirement at the lowest price' },
    { number: 983, title: 'Minimum Cost For Tickets', relation: 'similar_to', pattern: 'pick between single and bundled options' },
  ],
  code: python,
  commonChanges: [
    { name: 'More bundle types', text: 'Add one more candidate count per bundle type, or switch to a small dynamic program.' },
    { name: 'Larger requirements', text: 'Prove the best bundle count is within a small range, so large numbers still test only a handful.' },
  ],
  patterns: [
    { name: 'Candidate counts', text: 'Try zero, the smaller requirement, the larger requirement and nearby counts of the combined unit.' },
    { name: 'Edge case', text: 'If a bundle costs more than buying separately, zero bundles wins.' },
  ],
};
