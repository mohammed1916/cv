// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the single binary search over a virtual flat index: the matrix is read as one sorted run and each index maps to a row and column.

const SIMILAR = [
  { number: 240, title: 'Search a 2D Matrix II', relation: 'variation_of', pattern: 'rows and columns are each sorted but there is no flat ordering, so the search starts from a corner and discards a row or column each step' },
  { number: 704, title: 'Binary Search', relation: 'similar_to', pattern: 'the same halving of a window over sorted values, without the index-to-cell mapping' },
  { number: 33, title: 'Search in Rotated Sorted Array', relation: 'similar_to', pattern: 'binary search still halves the window, but first decides which half is sorted before choosing a side' },
];

const CODE = `def search_matrix(matrix, target):
    rows, cols = len(matrix), len(matrix[0])
    lo, hi = 0, rows * cols - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        value = matrix[mid // cols][mid % cols]
        if value == target:
            return True
        elif value < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Binary search over a flattened index',
  templateName: 'flat-index-binary-search',
  title: 'Search a 2D matrix',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Index mapping', text: 'Change how a flat index becomes a cell (row = index // cols, column = index % cols); the halving loop stays the same.' },
    { name: 'Return value', text: 'Return the position of the target or a boolean; once found, only the returned value changes, not the window updates.' },
    { name: 'Lower bound search', text: 'To find the first position at or above the target, keep the window moving left on a match and return lo at the end.' },
  ],
  patterns: [
    { name: 'One line of indices', text: 'Treating a grid as one sorted run turns a two-dimensional search into a single range of indices.' },
    { name: 'Discard the half that cannot hold the target', text: 'Each comparison removes every index on one side of mid, so the window shrinks by about half per step.' },
    { name: 'Empty window ends the search', text: 'The loop stops when lo passes hi, which is the only signal that the target is absent.' },
  ],
};
