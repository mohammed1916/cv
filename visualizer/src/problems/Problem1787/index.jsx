import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Classes', description: 'Each index class modulo k must share one value.' },
    { id: 'group', label: 'Fold class', description: 'Add one class to the xor table, keeping the cheapest cost per xor.' },
    { id: 'done', label: 'Complete', description: 'Report the cost that reaches xor 0.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and k, for example {"nums":[1,2,0,3,0],"k":1}',
  url: 'https://leetcode.com/problems/make-the-xor-of-all-segments-equal-to-zero/',
  complexity: 'O(n * k * V) time with V = 8 xor states in this visualization; the full problem uses bits up to 2^10.',
  question: "Change the fewest elements so that every segment of length k has an XOR of zero.",
  approaches: [
    { name: "Bit DP over XOR states", intuition: "Group positions by residue and track possible XOR values with a DP.", time: "O(n * k * V)", space: "O(k * V)" },
  ],
  examples: [
    { label: 'Six entries, k 3', input: '{"nums":[1,0,3,3,2,0],"k":3}' },
    { label: 'Eight entries, k 4', input: '{"nums":[5,5,2,6,0,1,4,7],"k":4}' },
  { label: 'Single number', input: "{\"nums\":[5],\"k\":1}" },
  { label: 'Equal values', input: "{\"nums\":[2,2,2,2],\"k\":2}" },
  { label: 'Largest k, alternating extremes', input: "{\"nums\":[7,0,7,0,7,0,7,0,7,0,7,0],\"k\":12}" },
  { label: 'Long run: 12 values', input: "{\"nums\":[3,1,3,7,0,3,6,2,5,5,7,2],\"k\":6}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} roleAt={i => `class ${i % run.input.k}`} />
    <table aria-label="Cheapest cost for each xor">
      <thead><tr><th>xor</th>{step.best.map((_, x) => <th key={x}>{x}</th>)}</tr></thead>
      <tbody><tr><th>cost</th>{step.best.map((cost, x) => <td key={x}>{cost === Infinity ? '-' : cost}</td>)}</tr></tbody>
    </table>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ZeroXorSegments() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every window of length k has the same xor as the window before it when the value leaving equals the value entering, so each index class modulo k must hold a single value.</p>
    <p>Each class picks one replacement value; the table tracks the cheapest total cost for every xor so far, and the answer is the cost of xor 0.</p>
  </>} />
}
