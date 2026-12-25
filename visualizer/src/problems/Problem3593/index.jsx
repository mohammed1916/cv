import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the leaves.' },
    { id: 'leaf', label: 'Leaf', description: 'A leaf path total is its own cost.' },
    { id: 'node', label: 'Node', description: 'Lift children that fall short of the largest child total.' },
    { id: 'done', label: 'Complete', description: 'Report how many nodes were raised.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, edges and cost (JSON)',
  url: 'https://leetcode.com/problems/minimum-increments-to-equalize-leaf-paths/',
  complexity: 'O(n) time. The visualization caps n at 8.',
  question: "In a tree with edge costs, find the fewest cost increments that make every leaf path from the root have equal total cost.",
  approaches: [
    { name: "Bottom-up balancing", intuition: "Walk from the leaves upward, raising the cheaper child branches to match the most expensive one at each node.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Star-shaped costs', input: '{"n":4,"edges":[[0,1],[1,2],[1,3]],"cost":[6,2,5,1]}' },
    { label: 'Two nodes, reversed edge', input: '{"n":2,"edges":[[1,0]],"cost":[9,3]}' },
    { label: 'Two nodes', input: '{"n":2,"edges":[[0,1]],"cost":[1,9]}' },
    { label: 'Equal costs', input: '{"n":3,"edges":[[0,1],[0,2]],"cost":[4,4,4]}' },
    { label: 'Chain with extreme costs', input: '{"n":4,"edges":[[0,1],[1,2],[2,3]],"cost":[9,1,9,1]}' },
    { label: 'Long run: 8 nodes', input: '{"n":8,"edges":[[0,1],[1,2],[0,3],[1,4],[4,5],[1,6],[2,7]],"cost":[3,9,2,2,2,1,4,7]}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="Node costs" length={run.input.n} valueAt={i => run.input.cost[i]} active={step.node ?? -1} />
  <output aria-label="Raised">{`Nodes raised so far: ${step.raised}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function EqualizeLeafPaths() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Raising a node shifts every path through it equally, so the only real differences are between siblings, and each sibling that falls short needs one raise.</p>
  </>} />
}
