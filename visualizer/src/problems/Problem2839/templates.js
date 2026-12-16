// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// A swap moves letters two apart, so each parity class stays inside its own group: compare the sorted groups.

const SIMILAR = [
  { number: 2840, title: 'Check if Strings Can be Made Equal With Operations II', relation: 'variation_of', pattern: 'the same swap idea with a longer string, so letters move within position parity' },
  { number: 242, title: 'Valid Anagram', relation: 'similar_to', pattern: 'sorted letters must match' },
  { number: 1347, title: 'Minimum Number of Steps to Make Two Strings Anagram', relation: 'similar_to', pattern: 'counts per letter' },
];

const CODE = `even = sorted(s[0::2]); odd = sorted(s[1::2])
even2 = sorted(t[0::2]); odd2 = sorted(t[1::2])
return even == even2 and odd == odd2
`;

export const template = {
  category: 'String',
  pattern: 'Compare sorted parity groups',
  templateName: 'parity-group-sort',
  title: 'Check if Strings Can be Made Equal With Operations I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Length', text: 'Four letters in this rule.' },
    { name: 'Groups', text: 'Even and odd positions form separate groups.' },
    { name: 'Sorting', text: 'Sorting each group ignores the order within it.' },
  ],
  patterns: [
    { name: 'Parity groups', text: 'A swap two apart stays in the same group.' },
    { name: 'Sort and compare', text: 'Equal sorted groups mean equal strings after moves.' },
    { name: 'Two checks', text: 'Both groups must match.' },
  ],
};
