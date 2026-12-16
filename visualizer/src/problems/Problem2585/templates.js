import { meta } from './meta';
import { python } from './algorithm';

const SIMILAR = [
  { number: 518, title: 'Coin Change II', relation: 'similar_to', pattern: 'count combinations one item type at a time' },
  { number: 1155, title: 'Number of Dice Rolls With Target Sum', relation: 'similar_to', pattern: 'count ways to reach a total with bounded choices' },
];

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Unlimited copies', text: 'With unlimited copies, this becomes a coin-change-style table.' },
    { name: 'Mod answer', text: 'Keep each table entry modulo 1e9+7 when the counts get large.' },
  ],
  patterns: [
    { name: 'One type at a time', text: 'Process question types one by one so each combination is counted once.' },
    { name: 'Bounded copies', text: 'For each type, add 0 up to count copies and carry points forward.' },
  ],
};
