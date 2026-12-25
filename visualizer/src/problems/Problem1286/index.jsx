import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'First', description: 'Start at the first combination.' },
    { id: 'emit', label: 'next()', description: 'Yield the combination at the current positions.' },
    { id: 'advance', label: 'Advance', description: 'Move the rightmost movable position, then reset the rest.' },
    { id: 'done', label: 'Complete', description: 'hasNext() is false; the sequence is finished.' },
  ],
  number: '1286', parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with characters (sorted letters) and combination_length (JSON)',
  url: 'https://leetcode.com/problems/iterator-for-combination/',
  complexity: 'O(k) work per next() call, plus O(n choose k) total output. The visualization caps input at 6 characters.',
  question: "Design an iterator over all combinations of a given length from a sorted string.",
  approaches: [
    { name: "Ordered combination generation", intuition: "Generate the combinations in lexicographic order and step through them one at a time.", time: "O(k) per call", space: "O(n choose k)" },
  ],
  examples: [
    { label: 'Three letters, pairs', input: '{"characters":"mnp","combination_length":2}' },
    { label: 'Four letters', input: '{"characters":"abcd","combination_length":3}' },
    { label: 'Single letter', input: '{"characters":"a","combination_length":1}' },
    { label: 'Full length', input: '{"characters":"abcdef","combination_length":6}' },
    { label: 'Long run: six letters, k 3', input: '{"characters":"abcdef","combination_length":3}' },
  ],
}

export default function IteratorForCombination() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Characters" length={run.characters.length} valueAt={i => run.characters[i]}
      active={step.moved} roleAt={i => (step.positions.includes(i) ? 'picked' : '')} />
    <IndexedSequence label="Yielded so far" length={step.out.length} valueAt={i => step.out[i]} />
  </>} renderReasoning={() => <>
    <p>The iterator never stores every combination. Each next() call yields the current positions, then moves the rightmost position that still has room and resets the positions after it.</p>
    <p>hasNext() is true exactly while some position can still move, so the loop stops after the last combination.</p>
  </>} />
}
