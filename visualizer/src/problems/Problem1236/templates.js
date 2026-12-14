// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a breadth-first crawl with a visited set and a host filter.
import { python } from './algorithm';

const SIMILAR = [
  { number: 133, title: 'Clone Graph', relation: 'similar_to', pattern: 'a graph walk with a visited map' },
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'a search that marks visited cells' },
  { number: 127, title: 'Word Ladder', relation: 'similar_to', pattern: 'a breadth-first walk over reachable items' },
];

export const template = {
  category: 'Graph search',
  pattern: 'Breadth-first search with a visited set',
  templateName: 'bfs-host-crawl',
  title: 'Web crawler',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Depth first', text: 'Use a stack in place of the queue to walk the same links.' },
    { name: 'Same host only', text: 'Filter links to one host before adding them.' },
    { name: 'Limit pages', text: 'Stop after a set number of pages.' },
  ],
  patterns: [
    { name: 'Visited set', text: 'Each address is crawled once, so the visited set stops loops.' },
    { name: 'Only the same host', text: 'Links are followed only when they share the start host.' },
    { name: 'Queue holds pending pages', text: 'New links wait in the queue until they are visited.' },
  ],
};
