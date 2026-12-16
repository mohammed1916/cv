// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template slides a 3 by 3 window over the grid and records the maximum inside each window.

const SIMILAR = [
  { number: 2640, title: 'Find the Score of All Prefixes of an Array', relation: 'similar_to', pattern: 'running maximum over a sliding segment' },
  { number: 661, title: 'Image Smoother', relation: 'similar_to', pattern: 'a 3 by 3 window over every cell' },
];

const CODE = `function largestLocal(grid) {
  const size = grid.length - 2
  const answer = Array.from({ length: size }, () => Array(size).fill(0))
  for (let top = 0; top < size; top++) {
    for (let left = 0; left < size; left++) {
      let best = 0
      for (let dr = 0; dr < 3; dr++) {
        for (let dc = 0; dc < 3; dc++) best = Math.max(best, grid[top + dr][left + dc])
      }
      answer[top][left] = best
    }
  }
  return answer
}`;

export const template = {
  category: 'Array',
  pattern: 'Sliding 3 by 3 maximum',
  templateName: 'window-max-3x3',
  title: 'Largest local values in a matrix',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window size', text: 'The window is always 3 by 3, so the output is two smaller than the input.' },
    { name: 'Minimum', text: 'Replace the maximum with a minimum to get the smallest local value.' },
    { name: 'Small grid', text: 'A grid of exactly three by three gives a single value.' },
  ],
  patterns: [
    { name: 'Window per top-left corner', text: 'Each output cell corresponds to one 3 by 3 block of the input.' },
    { name: 'Scan the block', text: 'Each block is read in full, so no value is skipped.' },
    { name: 'Output shape', text: 'The result is (n minus 2) by (n minus 2).' },
  ],
};
