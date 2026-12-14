// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts each city's roads, then checks every pair of cities with the shared road removed once.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1971, title: 'Find if Path Exists in Graph', relation: 'similar_to', pattern: 'builds degree or adjacency lists from the roads' },
  { number: 997, title: 'Find the Town Judge', relation: 'similar_to', pattern: 'counts incoming and outgoing links per node' },
  { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'reads the connections of each city' },
];

export const template = {
  category: 'Graphs',
  pattern: 'Degrees then pair check',
  templateName: 'degrees-pair-check',
  title: 'Maximal network rank',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Pair roads', text: 'Count the roads between the pair with a set instead of a list.' },
    { name: 'Largest pair', text: 'Compare pairs by a different score.' },
    { name: 'Directed', text: 'Count incoming and outgoing roads separately.' },
  ],
  patterns: [
    { name: 'Degree first', text: 'The rank of a pair starts from the two degrees, then removes the shared road once.' },
    { name: 'Check the link', text: 'A road between the pair is counted once, not twice.' },
    { name: 'Pair search', text: 'All pairs are compared, which is quadratic in the number of cities.' },
  ],
};
