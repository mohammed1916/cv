// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Tag then aggregate",
  templateName: "find-trending-hashtags",
  title: "Find Trending Hashtags",
  similarProblems: [
    { number: 3103, title: 'Find Trending Hashtags II', relation: 'variation_of', pattern: 'same ranking with a date range' },
    { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'count rows per group and keep the top ones' },
  ],
  code: python,
  commonChanges: [
    { name: 'Top N', text: 'Change how many tags are returned, or the tie order.' },
    { name: 'Month', text: 'Change the date filter to a different month.' },
  ],
  patterns: [
    { name: 'Extract the tag', text: 'Take the first hashtag from each tweet.' },
    { name: 'Group and rank', text: 'Count per tag, then take the three highest.' },
  ],
};
