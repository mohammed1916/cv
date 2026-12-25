import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { code, python, parseInput, buildTrace } from './algorithm'

const definition = {
  phases: [
    { id: 'setup', label: 'Setup', description: 'List the distinct edge weights as candidate answers.' },
    { id: 'search', label: 'Search', description: 'Binary search over the candidate weights.' },
    { id: 'check', label: 'Reverse BFS', description: 'Check whether every node reaches node 0 with edges up to the limit.' },
    { id: 'record', label: 'Narrow', description: 'Move the search range based on the check.' },
    { id: 'done', label: 'Result', description: 'Report the smallest working limit, or -1.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Graph JSON with n, edges [[from, to, weight]] and threshold',
  url: 'https://leetcode.com/problems/minimize-the-maximum-edge-weight-of-graph/',
  complexity: 'O(E log W + (n + E) log W) time for n nodes, E edges and W distinct weights. The visualization caps n at 8 and weights at 20.',
  question: "Build a graph with edge weights and find the smallest possible largest edge weight that still keeps the graph connected to a target.",
  approaches: [
    { name: "Binary search on the threshold", intuition: "Search for the smallest limit where a breadth-first search from the target reaches every node.", time: "O(E log W)", space: "O(n + E)" },
  ],
  examples: [
    { label: 'Chain to zero', input: '{"n":4,"edges":[[3,2,4],[2,1,2],[1,0,3],[0,3,1]],"threshold":2}' },
    { label: 'Fan into zero', input: '{"n":5,"edges":[[1,0,5],[2,0,2],[3,0,7],[4,0,1],[2,1,3]],"threshold":1}' },
    { label: 'Detour', input: '{"n":4,"edges":[[1,2,1],[2,3,6],[3,0,2],[1,0,9]],"threshold":1}' },
    { label: 'Smallest graph', input: '{"n":2,"edges":[[1,0,1]],"threshold":1}' },
    { label: 'Equal weights tie', input: '{"n":3,"edges":[[1,0,2],[2,0,2]],"threshold":1}' },
    { label: 'Longest chain', input: '{"n":8,"edges":[[7,6,9],[6,5,9],[5,4,9],[4,3,9],[3,2,9],[2,1,9],[1,0,9]],"threshold":7}' },
    { label: 'Long run: 8 nodes', input: '{"n":8,"edges":[[1,7,6],[0,2,8],[3,1,3],[0,6,5],[2,3,9],[2,6,7],[1,6,7],[0,6,7],[1,3,2],[5,1,2],[1,4,5],[1,2,5],[6,4,9],[0,2,5],[3,7,1]],"threshold":4}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <GraphTraversalView title="Reverse search toward node 0" n={run.input.n} edges={step.usable} directed
      current={step.current} neighbour={step.neighbour} visited={step.seen} frontier={step.queue} frontierKind="queue" />
    {step.weights && <AnswerRangeBar title="Candidate limits (distinct edge weights)" min={step.weights[0]} max={step.weights[step.weights.length - 1]}
      low={step.weights[step.lo] ?? step.weights[0]} high={step.weights[Math.min(step.hi, step.weights.length - 1)] ?? step.weights[0]}
      probe={step.mid !== null && step.mid !== undefined ? step.weights[step.mid] : null} verdict={step.probeOk} />}
    <p>{step.limit === null ? 'Choosing a limit' : `Current limit: ${step.limit}`}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimizeMaximumEdgeWeight() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each node keeps one outgoing edge, the one that leads toward node 0. That meets any threshold of 1 or more, so the threshold never changes the answer.</p>
    <p>Binary search works because a larger limit keeps every edge a smaller limit kept, so reachability to node 0 can only improve.</p>
  </>} />
}
