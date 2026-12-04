// Pure guided-story data for problem 1444. No JSX here: the React scenes live in LearningScenes.jsx.
import { buildTrace, parseInput } from './algorithm.js'

// Fixed edge-case inputs written for this story. Each answer is checked by the test file against an independent oracle.
// `rejected` marks an input the parser must refuse, so the scene explains the rule instead of showing a trace.
export const EDGE_CASES = {
  'trivial-one-piece': { input: { pizza: ['..', '.A'], k: 1 }, answer: 1 },
  'single-cell': { input: { pizza: ['A'], k: 1 }, answer: 1 },
  'too-few-apples': { input: { pizza: ['A.', '..'], k: 2 }, answer: 0 },
  'single-column': { input: { pizza: ['A', 'A'], k: 2 }, answer: 1 },
  'single-row': { input: { pizza: ['A.A'], k: 2 }, answer: 2 },
  'several-cuts-in-row': { input: { pizza: ['A.A.A'], k: 3 }, answer: 4 },
  'full-of-apples': { input: { pizza: ['AAA', 'AAA'], k: 2 }, answer: 3 },
  'maximum-pieces': { input: { pizza: ['AAAAAAAAAA'], k: 10 }, answer: 1 },
  'no-apples': { input: { pizza: ['..', '..'], k: 1 }, rejected: true },
}

// Narration for every text scene. Each one is two to four full sentences in original wording.
export const TEXT = {
  'pizza-input': 'The input is a grid of rows, where A marks a cell with an apple and a dot marks an empty cell. The number k says how many pieces the pizza must become. The task is to count the ways to make k minus one straight cuts so that every piece keeps at least one apple.',
  'output-rule': 'The answer is one whole number: the count of valid cut plans. The count can become very large, so it is reported modulo 1000000007. When the apples are too few to give every piece one, the count is zero.',
  'trivial-one-piece': 'When k is 1, nothing is cut and the whole pizza is the only piece. The count is 1 whenever at least one apple exists, wherever it sits. This example puts the single apple in the bottom-right corner, and the answer stays 1.',
  'single-cell': 'A one-cell pizza with an apple is the smallest legal input. There are no cut lines at all, so the answer is 1. The table holds one entry, and the base case fills it directly.',
  'too-few-apples': 'This pizza has one apple, but the request is two pieces. Each piece needs its own apple, so the second piece would be empty. The answer is 0.',
  'single-column': 'A pizza with one column can only be cut horizontally. With two rows there is exactly one place to cut, and both halves keep an apple. The answer is 1.',
  'single-row': 'A single row can only be cut vertically. The apples sit in columns 0 and 2, so a cut after column 0 or after column 1 leaves an apple on each side. The answer is 2.',
  'several-cuts-in-row': 'A row with three apples split into three pieces forces every piece to hold exactly one apple. The first cut must fall in one of two gaps, and the second cut in one of two gaps. The answer is 4.',
  'full-of-apples': 'When every cell holds an apple, every cut position is valid. A 2 by 3 pizza has one horizontal gap and two vertical gaps, so the answer for two pieces is 3.',
  'maximum-pieces': 'Ten pieces is the largest k the story allows. In a row of ten apples, each piece must be a single cell, so every gap gets a cut. Only one plan works, so the answer is 1.',
  'no-apples': 'A pizza with no apples fails the input rule before any counting starts. The parser reports that the pizza needs at least one apple. The story therefore shows the rule instead of a count.',
  'apples-decide': 'A piece can be handed away only if it keeps an apple, so each candidate cut is judged by the apples on the piece it removes. Counting apples in any rectangle takes a few additions and subtractions once a prefix table exists. That is why every cut can be tested cheaply.',
  'corner-rectangles': 'The next decision depends on what is left after each cut, so that leftover matters most. A cut across the top or down the left removes a strip, and what remains is always the lower-right part of the pizza. A state is therefore only a starting row, a starting column, and the number of pieces still to make.',
  'layer-table': 'The count for p pieces from a corner depends only on counts for p minus one pieces, so earlier answers never change. Filling the table one piece count at a time means every value is ready before it is read. Each layer reads only the layer before it.',
  'brute-force': 'Brute force tries every sequence of top and left cuts until the pieces are used up, then checks each piece for an apple. The number of sequences grows very quickly with k, so the work explodes. It is the simplest method to write, but it is far too slow for large pizzas.',
  'memo-free-recursion': 'Recursion on a corner and a piece count follows the same logic as the table, but it starts from the top. Without storing results, the same lower-right rectangle is solved again through many different cut orders. Remembering each answer removes that repeated work and leads to the table the solver uses.',
  'prefix-table-dp': 'This method fills a table one piece count at a time, and it uses prefix apple counts for constant-time checks. Each layer examines every cell and its cut positions, so the total is about k times rows times columns times the sum of rows and columns. The work stays polynomial and predictable.',
  'chosen-approach': 'The solver uses the bottom-up table with prefix apple counts. Brute force repeats work exponentially, and plain recursion repeats rectangles, so both are slower. The table visits each rectangle once per layer, which keeps the code short and the cost clear.',
}

// Implementation scenes: each draws its beats from the trace frames of one phase.
export const IMPLEMENTATION = {
  'impl-prefix': { phase: 'setup', lead: 'This step builds the prefix sums that every later apple check uses.' },
  'impl-base': { phase: 'base', lead: 'With one piece left, a region is valid only when it holds an apple.' },
  'impl-cell': { phase: 'cell', lead: 'For this cell, every possible first cut is examined before the total is written.' },
  'impl-cut': { phase: 'cut', lead: 'The valid cuts for this cell are added together from the earlier layer.' },
  'impl-done': { phase: 'done', lead: 'The answer is the top-left value after the last layer is filled.' },
}

const SKIPPED = 'This operation does not run for this input. With one piece there are no cells to extend. The step is skipped.'

// The fixed edge input is used for requirement scenes; other scenes use the input the reader has loaded.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (EDGE_CASES[id]) {
    const edge = EDGE_CASES[id]
    const edgeRun = edge.rejected ? null : buildTrace(parseInput(JSON.stringify(edge.input)))
    return [{ title: scene.title, narration: TEXT[id], run: edgeRun, edgeInput: edge.input, rejected: !!edge.rejected }]
  }
  if (IMPLEMENTATION[id]) {
    const { phase, lead } = IMPLEMENTATION[id]
    const frames = (run?.frames ?? []).filter(frame => frame.phase === phase)
    if (!frames.length) return [{ title: scene.title, narration: SKIPPED }]
    return frames.map(frame => ({ title: scene.title, narration: `${lead} ${frame.message}`, step: frame }))
  }
  return [{ title: scene.title, narration: TEXT[id] ?? scene.title }]
}
