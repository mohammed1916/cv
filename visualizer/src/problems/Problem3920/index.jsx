import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import FixedPointView from './FixedPointView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3920',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of 1 to 12 integers from 0 to 12',
  url: 'https://leetcode.com/problems/maximize-fixed-points-after-deletions/',
  complexity: 'O(n^2) time and O(n) space for n values. The visualization caps the array at 12 values; the table keeps one cell per survivor count.',
  question: "Delete some array values so that as many survivors as possible sit at the index equal to their value, and report that maximum.",
  approaches: [
    { name: "Best count per survivor count", intuition: "Process values in order and keep the best fixed-point count for each number of kept survivors.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Shifted start', input: '[3, 0, 4, 1]' },
    { label: 'Mixed run', input: '[5, 2, 6, 2, 1]' },
    { label: 'Single value', input: '[0]' },
    { label: 'Equal values', input: '[4,4,4]' },
    { label: 'Largest values alternating', input: '[12,0,12,0]' },
    { label: 'Long run: 12 items', input: '[10,11,8,1,2,1,7,5,10,8,9,11]' },
  ],
}

const renderTrace = ({ run, step }) => <FixedPointView run={run} step={step} />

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

export default function Problem3920Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderTrace}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
