import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ZeroSwapView from './ZeroSwapView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3936',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of 1 to 12 integers from 0 to 9',
  url: 'https://leetcode.com/problems/minimum-swaps-to-move-zeros-to-end/',
  complexity: 'O(n) time and O(n) space for n values. The visualization caps the array at 12 values.',
  question: "Find the fewest swaps needed to move every zero into the final positions of the array.",
  approaches: [
    { name: "Pair misplaced zeros with misplaced values", intuition: "Count zeros in the front and non-zero values in the back that are misplaced; each swap fixes one pair.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Zeros in front', input: '[0, 4, 0, 7, 1]' },
    { label: 'Mixed tail', input: '[5, 0, 3, 0]' },
    { label: 'Single zero', input: '[0]' },
    { label: 'Equal values', input: '[3,3,3]' },
    { label: 'Longest alternating', input: '[9,0,9,0,9,0,9,0,9,0,9,0]' },
    { label: 'Long run: 12 items', input: '[1,4,8,7,0,8,3,3,6,7,1,3]' },
  ],
}

const renderTrace = ({ run, step }) => <><IndexedSequence label="array" length={step.arr.length} valueAt={i => step.arr[i]} roleAt={i => i === step.left ? 'l' : i === step.right ? 'r' : ''} /><ZeroSwapView run={run} step={step} /></>

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function Problem3936Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderTrace}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
