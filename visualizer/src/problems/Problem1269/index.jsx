import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'One way to be at index 0 before any step.' },
    { id: 'cell', label: 'Fill step', description: 'Each position sums the ways to arrive from itself and its two neighbours.' },
    { id: 'done', label: 'Complete', description: 'Report the ways to finish at index 0.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with steps and arr_len (JSON)',
  url: 'https://leetcode.com/problems/number-of-ways-to-stay-in-the-same-place-after-some-steps/',
  complexity: 'O(steps * arr_len) time and space. The visualization caps both inputs at 12.',
  question: "Count the ways to stay at the same position after a number of steps in an array.",
  approaches: [
    { name: "DP over position", intuition: "Track the number of ways to be at each position after each step.", time: "O(steps x arr_len)", space: "O(arr_len)" },
  ],
  examples: [
    { label: 'Five steps, three cells', input: '{"steps":5,"arr_len":3}' },
    { label: 'Six steps, four cells', input: '{"steps":6,"arr_len":4}' },
    { label: 'Single position', input: '{"steps":1,"arr_len":1}' },
    { label: 'Steps equal length', input: '{"steps":2,"arr_len":2}' },
    { label: 'Largest arr_len', input: '{"steps":5,"arr_len":12}' },
    { label: 'Long run: 12 steps, 12 cells', input: '{"steps":12,"arr_len":12}' },
  ],
}

export default function StayInSamePlace() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <DPTable title="Ways by step (rows) and index (columns)" values={step.table}
      activeCell={step.position >= 0 ? { row: step.step, column: step.position } : null} />
    <output aria-label="Result">{step.total === null ? `Steps so far: ${step.step} of ${run.input.steps}` : `Answer: ${step.total}`}</output>
  </>} renderReasoning={() => <>
    <p>Each step, the walker moves left, right, or stays, and must remain inside the array. The ways to reach a position after a step come from the same position and its neighbours.</p>
    <p>The answer is the number of walks that finish at index 0 after exactly the given number of steps.</p>
  </>} />
}
