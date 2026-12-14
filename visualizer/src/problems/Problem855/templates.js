// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the gaps between seated students in an ordered structure, and seats each new student in the widest gap.
import { python } from './algorithm';

const SIMILAR = [
  { number: 295, title: 'Find Median from Data Stream', relation: 'similar_to', pattern: 'keeps two ordered structures and chooses the one that gives the best answer' },
  { number: 703, title: 'Kth Largest Element in a Stream', relation: 'similar_to', pattern: 'keeps an ordered set that is updated as each value arrives' },
  { number: 352, title: 'Data Stream as Disjoint Intervals', relation: 'similar_to', pattern: 'keeps ordered gaps or intervals, merged and split as items change' },
];

export const template = {
  category: 'Ordered sets',
  pattern: 'Ordered gaps',
  templateName: 'ordered-gaps-widest-seat',
  title: 'Exam room',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Tie-break', text: 'Change which seat wins a tie between equal gaps; the gap structure is unchanged.' },
    { name: 'Balanced tree', text: 'Keep the gaps in a balanced ordered set for logarithmic updates, with the same rules.' },
    { name: 'Different rule', text: 'Seat by a different criterion, such as the nearest seat, by changing the gap score.' },
  ],
  patterns: [
    { name: 'Best gap decides', text: 'The seat with the largest distance is in the widest gap, so the gaps are the state to keep.' },
    { name: 'Split on seat', text: 'Seating a student splits one gap into two, and removing a student merges neighbours.' },
    { name: 'Edge gaps', text: 'The ends of the row are special gaps, because a seat at the end has one neighbour.' },
  ],
};
