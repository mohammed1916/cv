import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import PointerRail from './PointerRail'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import authoredExamples from '../../config/examples/two-sum-ii.js'

const definition = {
  number: '167',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with a sorted numbers list and target (e.g. {"numbers":[2,7,11,15],"target":9})',
  url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/',
  complexity: 'O(n) time and O(1) extra space: each pointer moves at most n times.',
  question: 'Find two positions in a sorted array whose values add up to the target.',
  approaches: [
    { name: 'Two pointers from both ends', intuition: 'The sum tells which pointer to move: a small sum moves left, a large sum moves right.', time: 'O(n)', space: 'O(1)' },
  ],
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ numbers: example.numbers, target: example.target }),
  })),
}

const renderVisual = ({ run, step }) => <PointerRail run={run} step={step} />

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

export default function TwoSumIIWorkspace() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>The array is sorted. Starting from both ends, the sum tells which pointer can be safely discarded: a small sum drops left, a large sum drops right.</p>
      <p>{step.message}</p>
    </>}
  />
}
