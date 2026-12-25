import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set up the three segments.' },
    { id: 'rise', label: 'First rise', description: 'Find where the first strictly increasing run ends.' },
    { id: 'fall', label: 'Fall', description: 'Find where the strictly decreasing run ends.' },
    { id: 'tail', label: 'Tail', description: 'Check that the last segment strictly increases.' },
    { id: 'done', label: 'Verdict', description: 'Return whether the array is trionic.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array (JSON array of 3 to 12 integers from -1000 to 1000)',
  url: 'https://leetcode.com/problems/trionic-array-i/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "Check whether an array rises, falls, and then rises again, with the required strict steps.",
  approaches: [
    { name: "One pass with states", intuition: "Walk the array once, tracking which of the three phases is active.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Negatives and repeats', input: '[-3,8,8,-1,2]' },
    { label: 'Too short', input: '[2,1,3]' },
    { label: 'Smallest array', input: '[0,0,0]' },
    { label: 'Equal values', input: '[5,5,5]' },
    { label: 'Extreme values', input: '[-1000,1000,-1000]' },
    { label: 'Long run: 12 values', input: '[894,861,914,-891,164,241,-865,-47,303,-197,-9,925]' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="Array segments" length={run.input.length} valueAt={i => run.input[i]} active={step.q}
    roleAt={i => (i <= step.p ? 'rising' : i <= step.q ? 'falling' : 'rising again')} />
  <output aria-label="Trionic state">{step.message}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function TrionicArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>The first rise must end at a peak p, and the fall from p must end at a valley q. Both are forced by the greedy scan.</p>
    <p>Trionic needs 0 less than p, p less than q, and q before the last index, so the tail has at least two values to rise through.</p>
  </>} />
}
