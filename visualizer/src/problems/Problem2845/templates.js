import { meta } from './meta';
import { python } from './algorithm';

// Template stub for the guided pipeline: this folder's own Python solution. No similar problems are authored yet,
// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 974, title: 'Subarray Sums Divisible by K', relation: 'similar_to', pattern: 'count earlier prefixes with a matching remainder' },
    { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'prefix counts kept in a hash map' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different target remainder', text: 'Change the remainder being matched, which changes the residue looked up for each prefix.' },
    { name: 'Match a sum instead', text: 'Look up the prefix with the exact difference instead of the same remainder.' },
  ],
  patterns: [
    { name: 'Prefix counts', text: 'Count how many elements so far meet the condition, and reduce that count modulo the given modulus.' },
    { name: 'Look up the needed residue', text: 'A subarray is valid when the difference of two prefix residues equals the target, so add the count stored for that residue.' },
    { name: 'Seed with zero', text: 'Start the map with residue 0 seen once, so subarrays beginning at index 0 are counted.' },
  ],
};
