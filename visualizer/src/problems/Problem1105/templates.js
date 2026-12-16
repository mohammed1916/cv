// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Prefix partition table.
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Prefix partition table',
  templateName: 'filling-bookcase-shelves',
  title: 'Filling Bookcase Shelves',
  similarProblems: [
    { number: 1043, title: 'Partition Array for Maximum Sum', relation: 'similar_to', pattern: 'cut a sequence into runs and score each run by its largest element' },
    { number: 139, title: 'Word Break', relation: 'general_pattern', pattern: 'table over prefixes, trying every last piece that fits' },
    { number: 813, title: 'Largest Sum of Averages', relation: 'general_pattern', pattern: 'best score for each prefix after choosing where the last group starts' },
  ],
  code: python,
  commonChanges: [
    { name: 'Shelf cost', text: 'If a shelf costs its total thickness or its book count instead of its tallest book, only the running value changes.' },
    { name: 'Width limit', text: 'A different width rule, such as a book count cap, changes only the break test in the inner loop.' },
    { name: 'Order freedom', text: 'If books may be reordered, the prefix table no longer applies and the problem needs a different model.' },
  ],
  patterns: [
    { name: 'Best height per prefix', text: 'dp[end] holds the lowest total height for the first end books, built from smaller prefixes.' },
    { name: 'Grow the last shelf backwards', text: 'Walk start downward from end, adding thickness and tracking the tallest book until the width is exceeded.' },
    { name: 'Break early', text: 'Once the shelf is too wide, every longer shelf is also too wide, so the inner loop stops.' },
  ],
};
