// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Distinct tags then rank',
  templateName: 'problem3103-main',
  title: 'Find Trending Hashtags II',
  similarProblems: [
    { number: 3087, title: 'Find Trending Hashtags', relation: 'variation_of', pattern: 'same ranking with a fixed month' },
    { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'count per group and keep the top' },
  ],
  code: python,
  commonChanges: [
    { name: 'Date range', text: 'The range is a parameter, and the count of distinct tags per tweet stays the same.' },
    { name: 'Tie order', text: 'Change the tie rule to alphabetical or by count first.' },
  ],
  patterns: [
    { name: 'Distinct per tweet', text: 'A tag repeated in one tweet counts once.' },
    { name: 'Rank', text: 'Order by count descending and keep the top three.' },
  ],
};
