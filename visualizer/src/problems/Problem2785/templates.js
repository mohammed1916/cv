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
    { number: 345, title: 'Reverse Vowels of a String', relation: 'similar_to', pattern: 'pull out the vowels, reorder them, write them back in the vowel slots' },
    { number: 791, title: 'Custom Sort String', relation: 'similar_to', pattern: 'reorder characters by a defined order' },
  ],
  code: python,
  commonChanges: [
    { name: 'Descending order', text: 'Sort the vowels in reverse to place the largest codes first.' },
    { name: 'Other character class', text: 'Swap the vowel test for a digit or consonant test to reorder a different class of characters.' },
  ],
  patterns: [
    { name: 'Collect, sort, refill', text: 'Gather the vowels, sort them, then write them back one by one into the vowel positions.' },
    { name: 'Case matters', text: 'Capital letters have smaller codes than lowercase ones, so they sort first.' },
    { name: 'Consonants stay put', text: 'Only vowel positions are rewritten, so every other character keeps its index.' },
  ],
};
