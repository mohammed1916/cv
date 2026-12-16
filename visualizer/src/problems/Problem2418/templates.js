// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template pairs names with heights, then repeatedly takes the tallest remaining person, or sorts the pairs by height descending.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'pair values with their keys, then reorder by one field' },
  { number: 451, title: 'Sort Characters By Frequency', relation: 'similar_to', pattern: 'sort items by a computed key' },
];

const CODE = `function sortThePeople(names, heights) {
  const pairs = names.map((name, i) => ({ name, height: heights[i] }))
  pairs.sort((a, b) => b.height - a.height)
  return pairs.map(p => p.name)
}`;

export const template = {
  category: 'Sorting',
  pattern: 'Pair then sort by a key',
  templateName: 'pair-sort-by-key',
  title: 'Sort the people',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Descending order', text: 'Compare heights with the larger first to get tallest-to-shortest.' },
    { name: 'Equal heights', text: 'Heights are distinct in this problem, so no tie rule is needed here.' },
    { name: 'Other keys', text: 'Swap the sort key to order by any other field.' },
  ],
  patterns: [
    { name: 'Keep the pairing', text: 'Names stay attached to their heights while the array is sorted.' },
    { name: 'Sort by value', text: 'A comparison on height gives the required order.' },
    { name: 'Output the names', text: 'Only the names are returned, in the sorted order.' },
  ],
};
