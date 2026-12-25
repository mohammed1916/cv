import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import PairScanView from './PairScanView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2176',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with nums and k, e.g. {"nums":[3,1,2,2],"k":2}',
  url: 'https://leetcode.com/problems/count-equal-and-divisible-pairs-in-an-array/',
  complexity: 'O(n^2) time for the pair scan and O(1) extra space. The visualization caps the array at 12 values.',
  question: "Count the index pairs with equal values whose index product is divisible by k.",
  approaches: [
    { name: "Check every pair", intuition: "For each pair of indices i < j, test the equal values and the divisibility of i * j by k.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Repeats', input: '{"nums":[6,2,6,6,2],"k":3}' },
    { label: 'No repeats', input: '{"nums":[8,1,5,9],"k":2}' },
    { label: 'Divisor check', input: '{"nums":[5,5,5],"k":2}' },
    { label: 'Single value', input: '{"nums":[4],"k":1}' },
    { label: 'Pair with index product zero', input: '{"nums":[2,2],"k":2}' },
    { label: 'No equal values', input: '{"nums":[1,2,3,4],"k":5}' },
    { label: 'Largest input, k twelve', input: '{"nums":[9,9,9,9,9,9,9,9,9,9,9,9],"k":12}' },
    { label: 'Long run: 12 values', input: '{"nums":[1,3,1,2,3,2,3,2,3,1,3,1],"k":6}' },
  ],
}

const renderVisual = ({ run, step }) => <PairScanView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem2176Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Only pairs with an earlier index are tested; equal values qualify when their index product is divisible by k.</p>}
    />
  )
}
