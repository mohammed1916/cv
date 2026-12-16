// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a pair-by-pair check: swaps only work inside each parity class, so compare the sorted letters of each class.

const SIMILAR = [
  { number: 1502, title: 'Can Make Arithmetic Progression From Sequence', relation: 'similar_to', pattern: 'sort and compare a sequence against a target shape' },
  { number: 2839, title: 'Check if Strings Can be Made Equal With Operations I', relation: 'variation_of', pattern: 'the same parity-group swap idea on a four-letter string' },
];

const CODE = `def can_be_equal(s1, s2):
    even1 = sorted(s1[0::2])
    odd1 = sorted(s1[1::2])
    even2 = sorted(s2[0::2])
    odd2 = sorted(s2[1::2])
    return even1 == even2 and odd1 == odd2
`;

export const template = {
  category: 'Strings',
  pattern: 'Parity classes',
  templateName: 'parity-class-multiset',
  title: 'Check if strings can be made equal with operations II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Swap distance', text: 'Change the allowed swap distance, which changes the classes.' },
    { name: 'Length check', text: 'Reject unequal lengths before grouping.' },
  ],
  patterns: [
    { name: 'Classes by parity', text: 'Letters can only trade places within the same parity class.' },
    { name: 'Compare multisets', text: 'Sorted class contents must match.' },
  ],
};
