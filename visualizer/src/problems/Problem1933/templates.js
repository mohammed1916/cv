// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a run scan: group equal adjacent characters, then check the run lengths against the required pattern.
import { python } from './algorithm';

const SIMILAR = [
  { number: 443, title: 'String Compression', relation: 'similar_to', pattern: 'scan the string once and count the length of each run of equal characters' },
  { number: 1156, title: 'Swap For Longest Repeated Character Substring', relation: 'similar_to', pattern: 'group runs of equal characters, then reason about how neighbouring runs can join' },
];

export const template = {
  category: 'String',
  pattern: 'Scan runs of equal characters',
  templateName: 'run-length-scan',
  title: 'Decompose a digit string into equal-digit blocks',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different block lengths', text: 'Changing the required lengths changes only the check on each run, not the scan.' },
    { name: 'Exactly one special block', text: 'The scan keeps a count of blocks with the special length, and rejects any second one.' },
    { name: 'Runs too short', text: 'A run that cannot be split into the required lengths makes the whole string fail at once.' },
  ],
  patterns: [
    { name: 'Runs, not characters', text: 'Only the boundaries between runs matter, so the scan moves from run to run.' },
    { name: 'Check each run once', text: 'Each run is tested against the block lengths when it ends, so no run is revisited.' },
    { name: 'Single exception', text: 'The one block of length two is tracked with a flag, which keeps the check constant-space.' },
  ],
};
