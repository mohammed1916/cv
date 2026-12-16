// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Interval DP over sorted cuts.
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Interval DP over sorted cuts',
  templateName: 'minimum-cost-to-cut-a-stick',
  title: 'Minimum Cost to Cut a Stick',
  similarProblems: [
    { number: 312, title: 'Burst Balloons', relation: 'similar_to', pattern: 'choose the last item in an interval and combine the two sides' },
    { number: 1039, title: 'Minimum Score Triangulation of Polygon', relation: 'similar_to', pattern: 'try every split inside an interval' },
    { number: 1000, title: 'Minimum Cost to Merge Stones', relation: 'general_pattern', pattern: 'interval DP with a cost for combining a range' },
  ],
  code: python,
  commonChanges: [
    { name: 'Cost of a cut', text: 'The cost is the current segment length; change it if the cost uses another measure.' },
    { name: 'Open versus closed ends', text: 'Add the two ends as extra cut points so every interval has both boundaries.' },
    { name: 'Order of the cuts', text: 'Treat the cut as the last one made in the interval, which splits the problem cleanly.' },
  ],
  patterns: [
    { name: 'Add the ends', text: 'Put 0 and n into the sorted list of cuts so the whole stick is one interval.' },
    { name: 'Pick the last cut', text: 'For each interval, try every cut inside it as the final cut.' },
    { name: 'Short intervals first', text: 'Fill intervals in order of width so smaller answers are ready.' },
  ],
};
