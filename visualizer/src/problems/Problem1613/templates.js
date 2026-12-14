// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a gap finder: generate the full range of ids, then keep the ids that have no matching row.
import { python } from './algorithm';

const SIMILAR = [
  { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'compare each row with the rows around it to find a run that breaks or continues' },
  { number: 1225, title: 'Report Contiguous Dates', relation: 'similar_to', pattern: 'label rows by a shifted number so that consecutive values share a group, then find the group ends' },
];

export const template = {
  category: 'SQL',
  pattern: 'Generated range, left join, keep the unmatched',
  templateName: 'generated-range-gap',
  title: 'Find the missing customer ids',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Range start', text: 'If the sequence should start at a different number, the generated range starts there instead of at 1.' },
    { name: 'Range end', text: 'The range stops at the largest existing id, so ids past the end of the table are never reported as missing.' },
    { name: 'Empty table', text: 'With no rows there is no range to generate, so the result is empty.' },
  ],
  patterns: [
    { name: 'Generate, then compare', text: 'Build the full set of candidate numbers first, then test each one against the table.' },
    { name: 'Left join keeps the gaps', text: 'A left join from the generated numbers keeps every candidate, and the missing ones have no match on the right.' },
    { name: 'Bound by the data', text: 'The generated range is capped by the largest value in the table, so the output is finite.' },
  ],
};
