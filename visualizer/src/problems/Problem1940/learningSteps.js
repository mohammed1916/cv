// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Small authored inputs for the edge-case scenes. They are written for this lesson, not taken from any statement.
export const edgeExamples = {
  noCommon: [[1, 8], [2, 9], [3, 4, 8]],
  identical: [[6, 10, 11, 30], [6, 10, 11, 30]],
  single: [[4, 13]],
}

// Reference answer: the values present in every row, sorted. Used to check the scenes' claims.
export function commonValues(arrays) {
  const sets = arrays.map(arr => new Set(arr))
  return [...sets[0]].filter(v => sets.every(s => s.has(v))).sort((a, b) => a - b)
}

const TEXT = {
  'input-output': [
    'The input is 1 to 5 arrays, and each array holds 1 to 8 strictly increasing integers from 1 to 50.',
    'The output is the sorted list of values that appear in every array.',
  ],
  'expected-answer': [
    'For the current input, a value is part of the answer only when every array contains it.',
    'The answer is the list of those values, in increasing order.',
  ],
  'rule-sorted-rows': [
    'Each array is strictly increasing, so no value repeats inside one array.',
    'That means a value can be counted once per array without checking for duplicates.',
  ],
  'rule-shared-every-row': [
    'A value that appears in most arrays but not all of them is not part of the answer.',
    'Every array must contain the value, so one missing array removes it.',
  ],
  'rule-sorted-answer': [
    'The answer keeps the order the arrays already use, which is increasing.',
    'Because the values are sorted, the answer can be returned without any extra reordering of the rows.',
  ],
  'rule-subset-not-consecutive': [
    'A subsequence here is a set of shared values kept in order, not a run of neighbouring positions.',
    'Since every row is sorted by value, keeping the shared values in value order gives a valid answer.',
  ],
  'rule-row-limits': [
    'The input has between one and five arrays, and each array has at most eight values.',
    'These small limits keep every intermediate count visible in the trace.',
  ],
  'edge-no-common': [
    'Edge case: no value belongs to every row, so the answer is empty.',
    'Each value in the first row is missing from at least one later row, so no tally reaches the number of rows.',
  ],
  'edge-identical': [
    'Edge case: identical arrays retain every value.',
    'Every value is present in every row, so every tally equals the number of rows and every value is kept.',
  ],
  'edge-single-array': [
    'Edge case: a single array is its own subsequence.',
    'With one row, each value has a tally of one, which is the row count, so the whole array is the answer.',
  ],
  'intuition-sorted-order': [
    'The arrays are sorted, so a shared value sits at a predictable place in each row.',
    'That shared order is what lets us compare the rows as collections of values rather than as sequences to align.',
  ],
  'intuition-tally': [
    'Count, for each value, how many rows contain it.',
    'A value that reaches the row count appears everywhere, so it belongs to the answer.',
  ],
  'intuition-keep-shared': [
    'After tallying, filter the values down to those whose count equals the number of rows.',
    'The survivors are already the shared values, so sorting them gives the final list.',
  ],
  'alt-pairwise': [
    'Compare every value of the first row with every value of every other row.',
    'This is correct, but repeated scanning makes the work grow with the product of the row lengths.',
  ],
  'alt-repeated-intersection': [
    'Keep a candidate list and intersect it with the next row, one row at a time.',
    'Each intersection only shrinks the candidates, so the final candidates are the answer, but each step still reads a whole row.',
  ],
  'alt-merge-pointers': [
    'Keep one pointer per row and advance the smallest pointer until all rows agree.',
    'It avoids a hash map, yet it needs careful pointer bookkeeping when rows have different lengths.',
  ],
  'chosen-strategy': [
    'Count how many rows contain each value, then keep the values whose count equals the number of rows.',
    'One pass over every row builds the tallies, and one pass over the tallies builds the answer.',
  ],
}

// One beat per trace phase, taken from the matching run frames. Other scenes use authored text.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace') return []
  if (['count', 'pick', 'done'].includes(scene.id)) {
    if (!run) return []
    const rows = run.input.arrays.length
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    return frames.map(frame => {
      const tallies = Object.entries(frame.count ?? {}).map(([v, c]) => `${v} seen ${c} time(s)`).join(', ')
      let sentences
      if (frame.phase === 'count') {
        sentences = [frame.message, 'Each distinct value in this row adds one to its tally.', `Tallies so far: ${tallies || 'none'}.`, 'A tally only decides anything once every row has been read.']
      } else if (frame.phase === 'pick') {
        sentences = [frame.message, `A value stays only if its tally equals ${rows}, the number of rows.`, `The kept values are ${frame.common.join(', ') || 'none'}.`]
      } else {
        sentences = [frame.message, `The answer is ${JSON.stringify(frame.result)}, already in sorted order.`]
      }
      return { title: scene.title, narration: sentences.join(' '), step: frame }
    })
  }
  const sentences = TEXT[scene.id]
  return [{ title: scene.title, narration: (sentences ?? [scene.title]).join(' ') }]
}
