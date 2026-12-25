import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at index 0 with zero jumps.' },
    { id: 'pop', label: 'Expand', description: 'Look at the neighbours: one step left, one step right, and every index with the same value.' },
    { id: 'found', label: 'Last index', description: 'The last index is taken from the queue, so its distance is the answer.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum number of jumps.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with arr (integers from -20 to 20)',
  url: 'https://leetcode.com/problems/jump-game-iv/',
  complexity: 'O(n) time and space. Each value list is cleared after first use, so same-value jumps are scanned once.',
  question: "Find the fewest jumps to reach the last index, where jumps go to a neighbour or to an equal value.",
  approaches: [
    { name: "Breadth-first with value buckets", intuition: "Explore in layers and clear each value bucket after first use.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"arr":[100,-23,-23,404,100,23,23,23,3,404]}' },
    { label: 'Example 2', input: '{"arr":[7,6,9,6,9,6,9,7]}' },
    { label: "Single value", input: "{\"arr\":[5]}" },
    { label: "Equal values", input: "{\"arr\":[7,7,7,7]}" },
    { label: "Extremes, twelve values", input: "{\"arr\":[1000,-1000,1000,-1000,0,0,1000,-1000,-1000,1000,0,0]}" },
    { label: "Long run: twelve random values", input: "{\"arr\":[-116,-57,560,-262,-633,600,-391,-467,224,943,-422,431]}" },
  ],
}

export default function JumpGameIV() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Array" length={run.input.arr.length} valueAt={i => run.input.arr[i]} active={step.current ?? -1}
      roleAt={i => (step.frontier.includes(i) ? 'frontier' : step.visited.includes(i) ? 'visited' : '')} />
    <output aria-label="Jumps">{`Jumps so far: ${step.jumps ?? 'not yet'}`}</output>
  </>} renderReasoning={() => <>
    <p>Every move costs one jump and goes to a neighbour or to any index with the same value, so breadth-first order gives the fewest jumps.</p>
    <p>Once a value's index list has been used, every index on it is already reached at a distance no larger, so the list is cleared.</p>
  </>} />
}
