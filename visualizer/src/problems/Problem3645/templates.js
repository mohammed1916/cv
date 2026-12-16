// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { meta } from './meta';
import { python } from './algorithm';


export const template = {
  category: 'Dynamic Programming',
  pattern: 'Bitmask memo over the activated set',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 698, title: 'Partition to K Equal Sum Subsets', relation: 'similar_to', pattern: 'memoise a bitmask of used items' },
    { number: 464, title: 'Can I Win', relation: 'similar_to', pattern: 'memoise a bitmask of picked numbers' },
    { number: 1986, title: 'Minimum Number of Work Sessions to Finish the Tasks', relation: 'similar_to', pattern: 'bitmask DP over which items are already used' },
  ],
  code: python,
  commonChanges: [
    { name: 'Deactivation rule', text: 'If reaching the count x no longer removes elements, the state shrinks to just the active set and the count.' },
    { name: 'Larger input', text: 'With many elements the bitmask no longer fits, so look for a sorted greedy order instead of memoising every subset.' },
  ],
  patterns: [
    { name: 'State is the active set', text: 'The mask of activated elements fixes the count, so the mask alone is the memo key.' },
    { name: 'Dead elements', text: 'Once an element is deactivated it can never be used again, so remove it from the choices before trying the next activation.' },
  ],
};
