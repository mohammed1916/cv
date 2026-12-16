// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Preference rank lookup.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Preference rank lookup',
  templateName: 'problem1583-main',
  title: 'Count Unhappy Friends',
  similarProblems: [
    { number: 1366, title: 'Rank Teams by Votes', relation: 'general_pattern', pattern: 'build a rank table and compare by it' },
    { number: 1331, title: 'Rank Transform of an Array', relation: 'general_pattern', pattern: 'turn values into ranks for fast comparison' },
  ],
  code: python,
  commonChanges: [
    { name: 'Ties in a list', text: 'If equal ranks can occur, compare with strict less-than to avoid counting ties.' },
    { name: 'Group of three', text: 'Compare each friend against more than one candidate partner.' },
    { name: 'Pair count only', text: 'Return the pairs instead of the friends to list who is unhappy with whom.' },
  ],
  patterns: [
    { name: 'Rank table', text: 'Build rank[i][j] once, so any comparison is a single lookup.' },
    { name: 'Unhappy test', text: 'A friend is unhappy if they prefer someone who also prefers them back.' },
    { name: 'Stop on first', text: 'One such person is enough, so stop the search for that friend.' },
  ],
};
