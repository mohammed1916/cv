// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1135, title: 'Connecting Cities With Minimum Cost', relation: 'similar_to', pattern: 'minimum spanning tree with a virtual node' },
  { number: 1584, title: 'Min Cost to Connect All Points', relation: 'similar_to', pattern: 'minimum spanning tree with a virtual node' },
  { number: 1489, title: 'Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree', relation: 'similar_to', pattern: 'minimum spanning tree with a virtual node' },
];

export const template = {
  category: 'Graph',
  pattern: 'Minimum spanning tree with a virtual node',
  templateName: 'mst-virtual-node',
  title: 'Optimize Water Distribution in a Village',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Virtual node', text: 'Model the option of building a well as an edge to a source node.' },
    { name: 'Algorithm', text: 'Use Prim or Kruskal with union-find.' },
  ],
  patterns: [
    { name: 'Sort edges', text: 'Process cheapest edges first.' },
    { name: 'Union find', text: 'Skip an edge whose ends are already joined.' },
  ],
};
