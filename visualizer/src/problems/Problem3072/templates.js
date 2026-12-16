// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Data Structures',
  pattern: 'Two Fenwick trees over ranks',
  templateName: 'fenwick-greater-count',
  title: 'Distribute elements into two arrays',
  similarProblems: [
    { number: 3069, title: 'Distribute Elements Into Two Arrays I', relation: 'variation_of', pattern: 'same rule on small input with plain counting' },
    { number: 315, title: 'Count of Smaller Numbers After Self', relation: 'similar_to', pattern: 'Fenwick tree over compressed ranks' },
  ],
  code: python,
  commonChanges: [
    { name: 'Tie rule', text: 'The rule for equal counts decides which array gets the element.' },
    { name: 'Larger input', text: 'Keep two Fenwick trees so each count stays a log-time query.' },
  ],
  patterns: [
    { name: 'Rank values', text: 'Compress values so the tree can index them.' },
    { name: 'Greater-than count', text: 'Each array tree answers how many stored values are larger than the new one.' },
  ],
};
