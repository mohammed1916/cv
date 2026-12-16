// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Transitive closure',
  templateName: 'problem3383-main',
  title: 'Minimum Runes to Add to Cast Spell',
  similarProblems: [
    { number: 1557, title: 'Minimum Number of Vertices to Reach All Nodes', relation: 'similar_to', pattern: 'count nodes with no incoming reach' },
    { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'group nodes that reach each other' },
  ],
  code: python,
  commonChanges: [
    { name: 'Undirected links', text: 'If runes reach each other both ways, the answer is the number of groups with no starting rune.' },
    { name: 'Directed links', text: 'For one-way links, only groups that nothing feeds into count.' },
    { name: 'Free starting rune', text: 'A group with a starting rune is already covered and is skipped.' },
  ],
  patterns: [
    { name: 'Transitive closure', text: 'Compute which spells can reach which, then choose the runes that make each unreachable one reachable.' },
  ],
};
