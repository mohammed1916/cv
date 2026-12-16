// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { meta } from './meta';
import { python } from './algorithm';


export const template = {
  category: 'Dynamic Programming',
  pattern: 'Counts by parity and run length',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 940, title: 'Distinct Subsequences II', relation: 'similar_to', pattern: 'count subsequences by the last item' },
    { number: 673, title: 'Number of Longest Increasing Subsequence', relation: 'similar_to', pattern: 'count subsequences with a small state per item' },
    { number: 376, title: 'Wiggle Subsequence', relation: 'similar_to', pattern: 'state depends on the last step' },
  ],
  code: python,
  commonChanges: [
    { name: 'Longer runs', text: 'If runs up to three are allowed, add one more state per parity.' },
    { name: 'Modulus', text: 'Take the remainder after each addition when the count is large.' },
  ],
  patterns: [
    { name: 'State per ending', text: 'Keep the number of subsequences ending in each parity with run length one or two.' },
    { name: 'Edge case', text: 'A single element is itself a valid subsequence, so every start adds one.' },
  ],
};
