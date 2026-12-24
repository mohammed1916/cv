import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import WeightedGraphView from '../../components/shared/WeightedGraphView'
import { wgraphState } from '../../components/shared/wgraphModel.js'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin Dijkstra at node n.' },
    { id: 'settle', label: 'Distances', description: 'Settle the nearest unsettled node and relax its edges.' },
    { id: 'count', label: 'Count paths', description: 'Count restricted paths in increasing distance order.' },
    { id: 'done', label: 'Complete', description: 'Report the count from node 1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Graph {"n": nodes, "edges": [[u, v, w], ...]} (JSON)',
  url: 'https://leetcode.com/problems/number-of-restricted-paths-from-first-to-last-node/',
  complexity: 'O((V + E) log V) time for Dijkstra plus O(V log V + E) for the count. The visualization caps input at 8 nodes.',
  question: "Count the paths from the first node to the last that always move to nodes closer to the target.",
  approaches: [
    { name: "Dijkstra then path DP", intuition: "Compute distances to the last node, then count paths along which the distance decreases each step.", time: "O((V + E) log V)", space: "O(V + E)" },
  ],
  examples: [
    { label: 'Six-node weighted ring', input: '{"n":6,"edges":[[1,2,4],[2,3,1],[3,4,6],[4,5,2],[5,6,3],[6,1,5],[2,5,7]]}' },
    { label: 'Path', input: '{"n":3,"edges":[[1,2,1],[2,3,1],[1,3,5]]}' },
  { label: 'Single edge', input: "{\"n\":2,\"edges\":[[1,2,4]]}" },
  { label: 'Equal weights', input: "{\"n\":3,\"edges\":[[1,2,5],[2,3,5],[1,3,5]]}" },
  { label: 'Heaviest weights, first 14 pairs', input: "{\"n\":8,\"edges\":[[1,2,10],[1,3,10],[1,4,10],[1,5,10],[1,6,10],[1,7,10],[1,8,10],[2,3,10],[2,4,10],[2,5,10],[2,6,10],[2,7,10],[2,8,10],[3,4,10]]}" },
  { label: 'Long run: 8 nodes, 14 edges', input: "{\"n\":8,\"edges\":[[5,8,5],[7,1,8],[1,4,8],[7,8,2],[1,3,6],[2,6,6],[2,3,7],[7,3,1],[3,8,3],[7,6,9],[1,2,7],[5,2,1],[7,5,6],[5,3,9]]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <WeightedGraphView {...wgraphState({
      labels: Array.from({ length: run.input.n }, (_, i) => String(i + 1)),
      edges: run.input.edges.map(([u, v, w]) => [u - 1, v - 1, w]),
      dist: step.dist, settled: step.settled, active: step.current - 1,
      title: `Graph with distance to node ${run.input.n}`,
    }).wgraph} />
    <IndexedSequence label="Restricted path counts by node" length={run.input.n} indexOffset={1} active={step.current - 1} valueAt={i => step.ways[i] || '0'} />
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RestrictedPaths() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A restricted path moves only to nodes strictly closer to node n. Counting nodes from closest to farthest means every neighbour that a node may step to already has its count.</p>
  </>} />
}
