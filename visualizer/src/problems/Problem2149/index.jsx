import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2149',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Equal positives and negatives as a JSON array',
  url: 'https://leetcode.com/problems/rearrange-array-elements-by-sign/',
  complexity: 'O(n) time and O(n) space for the output.',
  question: "Rearrange an array so positive and negative numbers alternate, starting with a positive, keeping each sign's original order.",
  approaches: [
    { name: "Two write pointers", intuition: "Write positives into even slots and negatives into odd slots, each in the order they appear.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Already alternating', input: '[4,-3,2,-7]' },
    { label: 'Negatives first', input: '[-2,-5,6,3]' },
    { label: 'Smallest pair', input: '[1,-1]' },
    { label: 'Repeated magnitudes', input: '[-5,5,-5,5]' },
    { label: 'Long run of negatives', input: '[-4,-6,-8,1,2,3]' },
  ],
}

const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label="Input (current value highlighted)" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.i} roleAt={() => ''} />
          <IndexedSequence label="Output (p writes even slots, q writes odd slots)" length={step.result.length} valueAt={i => (step.result[i] === null ? '·' : step.result[i])} active={-1} roleAt={i => (i === step.p ? 'p' : i === step.q ? 'q' : '')} />
        </>
      )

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

export default function Problem2149Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Positive and negative values are written into the even and odd slots by two independent pointers, so each sign keeps its encounter order.</p>}
    />
  )
}
