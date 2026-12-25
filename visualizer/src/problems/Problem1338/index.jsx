import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'count', label: 'Count', description: 'Count how often each value appears.' },
    { id: 'pick', label: 'Remove a value', description: 'Remove every copy of the next most frequent value.' },
    { id: 'done', label: 'Complete', description: 'Report the size of the chosen set.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Even-length array of integers 1 to 9 as JSON',
  url: 'https://leetcode.com/problems/reduce-array-size-to-the-half/',
  complexity: 'O(n log n) time for sorting the counts, O(n) space.',
  question: "Remove the fewest distinct values so that at least half the array is gone.",
  approaches: [
    { name: "Greedy by frequency", intuition: "Count each value and remove the most frequent values first until half is removed.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Pairs of unequal sizes', input: '[7,2,2,5,5,5,9,9]' },
    { label: 'Mixed singles and pairs', input: '[1,3,3,8,6,6]' },
    { label: "Single pair", input: "[1,1]" },
    { label: "Two equal pairs", input: "[2,2,9,9]" },
    { label: "Fourteen values, extremes", input: "[9,9,9,9,9,9,9,9,9,9,9,9,9,1]" },
    { label: "Long run: fourteen random values", input: "[8,2,2,8,7,7,2,1,8,7,7,5,6,4]" },
  ],
}

export default function ReduceArrayToHalf() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Array" length={run.input.length} valueAt={i => run.input[i]} roleAt={i => (step.chosen.includes(run.input[i]) ? 'removed' : '')} />
    <output aria-label="Removed so far">{`Removed ${step.removed} of ${run.input.length}; chosen values: ${step.chosen.join(', ') || 'none'}`}</output>
  </>} renderReasoning={() => <>
    <p>Removing a value takes out all of its copies, so the values with the most copies give the most progress per choice.</p>
    <p>Taking values in decreasing frequency order reaches half the array with the fewest chosen values.</p>
  </>} />
}
