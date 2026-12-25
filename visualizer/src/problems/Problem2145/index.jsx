import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2145',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with differences, lower and upper',
  url: 'https://leetcode.com/problems/count-the-hidden-sequences/',
  complexity: 'O(n) time for n differences; O(1) extra space (the trace keeps every offset for display).',
  question: "Count how many hidden sequences fit a list of differences and a range of allowed values.",
  approaches: [
    { name: "Range of prefix sums", intuition: "The hidden values are a starting value plus prefix sums of the differences, so the starting value must keep the whole sequence in range.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Single step, exact fit', input: '{"differences":[7],"lower":0,"upper":7}' },
    { label: 'Zero steps, one value', input: '{"differences":[0,0],"lower":5,"upper":5}' },
    { label: 'Rising steps, span fits', input: '{"differences":[1,1],"lower":0,"upper":2}' },
    { label: 'Span too wide', input: '{"differences":[2,3],"lower":0,"upper":4}' },
    { label: 'Steps up and down', input: '{"differences":[3,-5,2],"lower":-4,"upper":4}' },
    { label: 'Large values', input: '{"differences":[60000,-30000,-20000],"lower":-100000,"upper":100000}' },
  ],
}

const renderVisual = ({ step }) => (
        <>
          <IndexedSequence label="Offsets from the first value (lowest and highest mark the span)" length={step.offsets.length} valueAt={i => step.offsets[i]} active={-1} roleAt={i => (step.offsets[i] === step.high ? 'highest' : step.offsets[i] === step.low ? 'lowest' : '')} />
          <RecordStateTable label="Span of offsets" columns={['lowest', 'highest', 'count']} rows={[{ lowest: step.low, highest: step.high, count: step.count ?? '–' }]} />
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

export default function Problem2145Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} The starting value must keep every running offset inside the bounds, so the count is the room left once the total spread of the sequence is placed.</p>}
    />
  )
}
