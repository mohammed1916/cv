// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the tiered lookup: try exact matches, then case-insensitive ones, then matches with vowels masked.
import { python as CODE } from './algorithm';

export const template = {
  category: 'Hash table',
  pattern: 'Tiered hash lookup with normalised keys',
  templateName: 'tiered-normalised-lookup',
  title: 'Vowel spellchecker',
  similarProblems: [
  { number: 290, title: 'Word Pattern', relation: 'similar_to', pattern: 'map each pattern letter to a word through a hash table' },
  { number: 205, title: 'Isomorphic Strings', relation: 'similar_to', pattern: 'build a mapping table and check consistency' },
  { number: 49, title: 'Group Anagrams', relation: 'similar_to', pattern: 'use a normalised key to group items that match' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Match rule', text: 'Add or drop a tier (for example, prefix matching), and the lookup order is the only change.' },
    { name: 'Normalisation', text: 'Change the key transform, such as stripping punctuation, and every tier uses the new key.' },
    { name: 'Tie break', text: 'Choose the last match or the lexicographically smallest, which changes only the stored value.' },
  ],
  patterns: [
    { name: 'Precedence by tier', text: 'Try the strictest match first, and fall back to looser matches only when the stricter one fails.' },
    { name: 'Normalise the key', text: 'Map each word to a canonical form so that many spellings share one table entry.' },
    { name: 'Build the table once', text: 'Index the word list before answering queries, so each query is one lookup per tier.' },
  ],
};
