// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template groups rows into runs: a run continues while the next value is exactly one more than the last.
import { sql } from './algorithm';

const SIMILAR = [
  { number: 128, title: 'Longest Consecutive Sequence', relation: 'variation_of', pattern: 'the same consecutive-run idea, measured over a set of numbers instead of dates' },
  { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'a row is compared with the rows before it to see whether a run continues' },
];

export const template = {
  category: 'Consecutive Runs',
  pattern: 'Constant difference marks one run',
  templateName: 'consecutive-run-islands',
  title: 'Find users with a long run of days',
  similarProblems: SIMILAR,
  code: sql,
  commonChanges: [
    { name: 'Different run length', text: 'Change the threshold on the run length; the grouping stays the same.' },
    { name: 'Gaps allowed', text: 'Allow a missing day by changing the difference test, which changes the grouping key.' },
    { name: 'Return value', text: 'Return the start and end dates of each run.' },
  ],
  patterns: [
    { name: 'Same key, same run', text: 'Subtracting a row number from each date gives a key that is constant across one unbroken run.' },
    { name: 'Dedupe first', text: 'Repeated logins on one day are merged before counting, or a run would look longer than it is.' },
    { name: 'Calendar arithmetic', text: 'Differences are measured in calendar days, so runs can cross month and year boundaries.' },
  ],
};
