// Template for the guided pipeline’s Similar, Template, Changes and Patterns stages.
// The template is a set difference in SQL: a friend’s liked pages minus the pages user 1 already likes, with friendships counted in both directions.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1321, title: 'Restaurant Growth', relation: 'similar_to', pattern: 'a grouped table joined to a calendar' },
  { number: 511, title: 'Game Play Analysis I', relation: 'similar_to', pattern: 'a grouped table filtered per user' },
  { number: 1068, title: 'Product Sales Analysis I', relation: 'similar_to', pattern: 'joins that carry a second table’s fields' },
];

export const template = {
  category: 'Database',
  pattern: 'Join through friends then exclude',
  templateName: 'sql-join-exclude',
  title: 'Page recommendations',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Union for both directions', text: 'Union the two friendship directions instead of filtering on either column.' },
    { name: 'Not exists', text: 'Use NOT EXISTS for the exclusion; it avoids issues with nulls.' },
    { name: 'Distinct pages', text: 'Add DISTINCT so a page liked by two friends appears once.' },
  ],
  patterns: [
    { name: 'Undirected edges', text: 'A friendship must be counted from both ends.' },
    { name: 'Exclude what is already liked', text: 'Remove the user’s own likes from the candidate set.' },
    { name: 'Distinct results', text: 'A candidate page is reported once however many friends like it.' },
  ],
};
