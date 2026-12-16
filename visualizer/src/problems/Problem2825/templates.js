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
    { number: 392, title: 'Is Subsequence', relation: 'variation_of', pattern: 'one pointer into the target advanced on each match' },
    { number: 524, title: 'Longest Word in Dictionary through Deleting', relation: 'similar_to', pattern: 'subsequence check against several candidates' },
  ],
  code: python,
  commonChanges: [
    { name: 'More than one increment', text: 'Allow advancing a letter by up to some number of steps by testing each step in the match condition.' },
    { name: 'Limited uses', text: 'Allow only a set number of advanced letters by counting them and failing when the count passes the limit.' },
  ],
  patterns: [
    { name: 'Greedy match', text: 'Take the earliest source letter that fits the next target letter; waiting never helps.' },
    { name: 'Wrap from z to a', text: 'The advanced form of z is a, so the check compares with the next letter modulo 26.' },
    { name: 'Empty target', text: 'An empty second string is always a match.' },
  ],
};
