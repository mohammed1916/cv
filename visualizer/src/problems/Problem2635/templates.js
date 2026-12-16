// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a single map pass: apply the transform to each element with its index.

const CODE = `def map_items(arr, fn):
    result = []
    for i, x in enumerate(arr):
        result.append(fn(x, i))     # the callback gets the value and its index
    return result
`;

const SIMILAR = [
  { number: 2634, title: 'Filter Elements from Array', relation: 'similar_to', pattern: 'build a new array with a callback' },
  { number: 2626, title: 'Array Reduce Transformation', relation: 'similar_to', pattern: 'callback applied across an array' },
];

export const template = {
  category: 'Functions',
  pattern: 'Map with index',
  templateName: 'map-with-index',
  title: 'Apply transform over each element in array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Callback inputs', text: 'Change the arguments passed to the callback, such as adding the array.' },
    { name: 'Output shape', text: 'Keep the output the same length as the input.' },
  ],
  patterns: [
    { name: 'One pass', text: 'Visit each element once and build a new list.' },
    { name: 'Pass the index', text: 'The callback can use the position when it needs it.' },
  ],
};
