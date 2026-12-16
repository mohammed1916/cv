import { meta } from './meta';
import { python } from './algorithm';

// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 14, title: 'Longest Common Prefix', relation: 'similar_to', pattern: 'compare shared prefixes' },
    { number: 208, title: 'Implement Trie (Prefix Tree)', relation: 'similar_to', pattern: 'count words that share a prefix' },
  ],
  code: python,
  commonChanges: [
    { name: 'Trie', text: 'Store counts in a trie so the longest prefix with count at least k is found by a walk.' },
    { name: 'One removal at a time', text: 'Subtract the removed word from the counts, query, then add it back.' },
    { name: 'Different k', text: 'k decides the minimum number of words sharing the prefix.' },
  ],
  patterns: [
    { name: 'Prefix counts', text: 'Count how many words share each prefix.' },
    { name: 'Remove, query, restore', text: 'For each word, take it out, find the longest prefix with count k, then put it back.' },
  ],
};
