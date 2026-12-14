// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template orders each user's rows by date, then averages a fixed window of recent rows for each date.
import { sql } from './algorithm';

const SIMILAR = [
  { number: 1321, title: 'Restaurant Growth', relation: 'similar_to', pattern: 'a rolling window over days, summed and averaged per date' },
  { number: 601, title: 'Human Traffic of Stadium', relation: 'similar_to', pattern: 'a window of consecutive rows checked against a condition on every row' },
];

export const template = {
  category: 'SQL Window Functions',
  pattern: 'Order by date, average a window of rows',
  templateName: 'rolling-window-average',
  title: 'Three day rolling average',
  similarProblems: SIMILAR,
  code: sql,
  commonChanges: [
    { name: 'Different window length', text: 'Change the frame size in the window clause; the ordering stays.' },
    { name: 'Per user', text: 'Partition by the user before the window; the frame logic is unchanged.' },
    { name: 'Missing days', text: 'Fill in missing dates first, or the window will span gaps in the calendar.' },
  ],
  patterns: [
    { name: 'Order defines the window', text: 'The frame is defined over rows sorted by date, so the sort is part of the rule.' },
    { name: 'Partial windows at the start', text: 'The first rows have fewer than three days, and the average uses only the days present.' },
    { name: 'Average rounded at the end', text: 'Rounding happens once, on the final average, not on the intermediate sums.' },
  ],
};
