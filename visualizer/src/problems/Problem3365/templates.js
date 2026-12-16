import { meta } from './meta';
import { python } from './algorithm';

// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 242, title: 'Valid Anagram', relation: 'similar_to', pattern: 'compare letter counts of two strings' },
    { number: 49, title: 'Group Anagrams', relation: 'similar_to', pattern: 'key every block by its sorted letters' },
    { number: 1347, title: 'Minimum Number of Steps to Make Two Strings Anagram', relation: 'similar_to', pattern: 'count differences between two letter bags' },
  ],
  code: python,
  commonChanges: [
    { name: 'Order matters', text: 'If blocks must stay in order, compare block by block with an index instead of using a bag.' },
    { name: 'Unequal blocks', text: 'If blocks may differ in length, the bag key needs the block text itself, not just a length.' },
    { name: 'Return the leftovers', text: 'To also list the blocks not matched, subtract the target bag from the source bag.' },
  ],
  patterns: [
    { name: 'Equal blocks', text: 'Cut s into k equal blocks; the length must divide evenly.' },
    { name: 'Bag equality', text: 'Count each block in s and in t; the two bags must be identical.' },
  ],
};
