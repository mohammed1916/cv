// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template starts from the supplies and repeatedly unlocks any recipe whose ingredients are all available, like a topological sort.
import { python } from './algorithm';

const SIMILAR = [
  { number: 207, title: 'Course Schedule', relation: 'similar_to', pattern: 'a topological order over prerequisites' },
  { number: 210, title: 'Course Schedule II', relation: 'variation_of', pattern: 'the same order, returned as a list' },
  { number: 1462, title: 'Course Schedule IV', relation: 'similar_to', pattern: 'reachability over prerequisite edges' },
];

export const template = {
  category: 'Graphs',
  pattern: 'Topological order from supplies',
  templateName: 'topological-from-supplies',
  title: 'Find all possible recipes',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Cycle check', text: 'Report a cycle as a failure when it appears.' },
    { name: 'Counts', text: 'Count missing ingredients per recipe.' },
    { name: 'Return order', text: 'Keep the order in which recipes unlock.' },
  ],
  patterns: [
    { name: 'Unlock by in-degree', text: 'A recipe is ready when all its ingredients are known.' },
    { name: 'Queue the ready', text: 'Each unlocked recipe may unlock others.' },
    { name: 'Visit each edge once', text: 'Each ingredient link is used once.' },
  ],
};
