import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty prefix', description: 'Zero values split into zero pieces at cost zero.' },
    { id: 'cell', label: 'Last piece', description: 'Try every start for the last piece and keep the cheapest total.' },
    { id: 'done', label: 'Complete', description: 'Report the cheapest split of all values into k pieces.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and k (JSON)',
  url: 'https://leetcode.com/problems/partition-array-to-minimize-xor/',
  complexity: 'O(k * n^2) time and O(k * n) space. The visualization caps nums at 6 values.',
  question: "Split an array into k contiguous parts so that the sum of the XOR values of the parts is as small as possible.",
  approaches: [
    { name: "Prefix DP over cut points", intuition: "Build a DP table over prefixes and the number of parts, trying every last cut.", time: "O(k * n^2)", space: "O(k * n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,2,3],"k":1}' },
    { label: 'Example 2', input: '{"nums":[1,2,3],"k":3}' },
    { label: 'Single largest value', input: '{"nums":[15],"k":1}' },
    { label: 'Equal values', input: '{"nums":[4,4,4,4],"k":2}' },
    { label: 'Largest k and values', input: '{"nums":[15,1,15,1,15,1],"k":6}' },
    { label: 'Long run: 6 values', input: '{"nums":[4,2,2,7,11,8],"k":3}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <DPTable title="Cheapest total (rows: pieces, columns: values used)" values={step.table}
    activeCell={step.cell ? { row: step.cell[0], column: step.cell[1] } : null} />
  <output aria-label="Result">{step.phase === 'done' ? `Answer: ${run.result}` : `Splitting into ${run.input.k} pieces`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function PartitionArrayMinimizeXor() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>Each piece costs the XOR of its values, and the pieces are contiguous and non-empty.</p>
    <p>The cell for p pieces and e values tries every start for the last piece and adds that piece's XOR to the best split before it.</p>
  </>} />
}
