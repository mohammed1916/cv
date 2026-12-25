import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a total of zero.' },
    { id: 'fold', label: 'Fold in', description: 'Xor each derived bit into the total.' },
    { id: 'done', label: 'Complete', description: 'Decide whether a binary original exists.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with derived (0 and 1), for example {"derived":[1,1,0]}',
  url: 'https://leetcode.com/problems/neighboring-bitwise-xor/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "Given a derived array from XOR of neighbours in a circular array, decide whether a valid original binary array exists.",
  approaches: [
    { name: "XOR of all values", intuition: "The answer exists exactly when the XOR of the derived array is zero.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"derived":[1,1]}' },
    { label: 'Example 2', input: '{"derived":[1,0]}' },
    { label: 'Single zero', input: '{"derived":[0]}' },
    { label: 'Odd parity: no original array', input: '{"derived":[1]}' },
    { label: 'Equal entries, twelve values', input: '{"derived":[1,1,1,1,1,1,1,1,1,1,1,1]}' },
    { label: 'Long run: 12 entries', input: '{"derived":[0,0,0,1,0,1,0,1,0,1,0,0]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Derived bits" length={run.input.derived.length} valueAt={i => run.input.derived[i]} active={step.index} roleAt={i => (i < step.index ? 'folded' : '')} />
    <output aria-label="Total">{`Running total: ${step.total}`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function NeighboringBitwiseXor() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Every original bit appears in exactly two derived values, once as a left neighbor and once as a right neighbor. Xoring the derived array therefore cancels every original bit.</p>
    <p>The total is 0 exactly when a consistent circular original exists, and choosing the first original bit determines the rest.</p>
  </>} />
}
