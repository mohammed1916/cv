import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Walk', description: 'Walk along the path or cycle to order the nodes.' },
    { id: 'assign', label: 'Assign', description: 'Give each node on the walk the next zigzag value.' },
    { id: 'done', label: 'Complete', description: 'Sum the products over all edges.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n and edges (JSON)',
  url: 'https://leetcode.com/problems/maximum-sum-of-edge-values-in-a-graph/',
  complexity: 'O(n + m) time after sorting the zigzag values, which are built directly. The visualization caps n at 12.',
  question: "Assign values to the edges of a graph to maximize the sum of values on adjacent edges.",
  approaches: [
    { name: "Degree-based path or cycle", intuition: "A connected graph of degree at most two is a path or a cycle, so sort the values and assign them.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Path', input: '{"n":4,"edges":[[0,1],[1,2],[2,3]]}' },
    { label: 'Cycle', input: '{"n":6,"edges":[[0,3],[4,5],[2,0],[1,3],[2,4],[1,5]]}' },
    { label: 'Two nodes', input: '{"n":2,"edges":[[0,1]]}' },
    { label: 'Simple cycle', input: '{"n":3,"edges":[[0,1],[1,2],[2,0]]}' },
    { label: 'Largest path', input: '{"n":12,"edges":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11]]}' },
    { label: 'Long run: 12-node cycle', input: '{"n":12,"edges":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,0]]}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="Zigzag values in walk order" length={run.z.length} valueAt={i => run.z[i]} active={step.at ?? -1}
    roleAt={i => (i <= (step.at ?? -1) ? 'placed' : '')} />
  <output aria-label="Sum">{step.phase === 'done' ? `Total: ${run.result}` : 'Total not known yet'}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function MaximumSumOfEdgeValues() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The larger values go in the middle of the walk so that each large value is multiplied by two large neighbours.</p>
  </>} />
}
