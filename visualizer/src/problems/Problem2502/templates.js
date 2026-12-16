// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1845, title: 'Seat Reservation Manager', relation: 'similar_to', pattern: 'hand out the lowest free slot and take slots back' },
  { number: 855, title: 'Exam Room', relation: 'similar_to', pattern: 'choose a free slot by a fixed rule' },
];

export const template = {
  category: 'Design',
  pattern: 'Linear scan of memory',
  templateName: 'approach-linear-scan-of-memory',
  title: 'Design Memory Allocator',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Faster search', text: 'A sorted list of free blocks avoids the linear scan for the leftmost fit.' },
    { name: 'Different fit rule', text: 'Best fit or first fit changes only the block chosen, not the release step.' },
  ],
  patterns: [
    { name: 'Leftmost run', text: 'Scan memory for the first run of free units long enough for the request.' },
    { name: 'Free by owner', text: 'Release by scanning for units tagged with the id and returning how many were cleared.' },
  ],
};
