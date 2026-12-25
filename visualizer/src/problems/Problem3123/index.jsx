import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import IndexedSequence from '../../components/shared/IndexedSequence'
import WeightedGraphView from '../../components/shared/WeightedGraphView'
import { wgraphState } from '../../components/shared/wgraphModel.js'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Plan', description: 'Explain the two-sided distance test.' },
    { id: 'distances', label: 'Distances', description: 'Run Dijkstra from node 0 and from node n-1.' },
    { id: 'check', label: 'Check edge', description: 'Test whether the edge lies on a shortest total path.' },
    { id: 'done', label: 'Complete', description: 'Report every edge flag.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Undirected weighted graph {"n", "edges": [[a, b, w], ...]} (JSON)',
  url: 'https://leetcode.com/problems/find-edges-in-shortest-paths/',
  complexity: 'O((V + E) log V) time for two Dijkstra runs. The visualization caps input at 6 nodes and 9 edges.',
  question: "Find which edges lie on at least one shortest path from node 0 to node n minus 1 in a weighted undirected graph.",
  approaches: [
    { name: "Two Dijkstra runs and an edge test", intuition: "An edge is on a shortest path when its distances from both ends add up to the shortest total.", time: "O((V + E) log V)", space: "O(V + E)" },
  ],
  examples: [
    { label: 'Five nodes in a ring', input: '{"n":5,"edges":[[0,4,3],[4,2,1],[2,1,6],[1,3,2],[3,0,4]]}' },
    { label: 'Example 2', input: '{"n":4,"edges":[[2,0,1],[0,1,1],[1,3,5],[2,3,1]]}' },
    { label: "Two nodes, one edge", input: "{\"n\":2,\"edges\":[[0,1,1]]}" },
    { label: "Equal weights", input: "{\"n\":3,\"edges\":[[0,1,2],[1,2,2],[0,2,2]]}" },
    { label: "Largest weights, 6 nodes", input: "{\"n\":6,\"edges\":[[0,1,6],[1,2,6],[2,3,6],[3,4,6],[4,5,6],[0,5,6],[0,2,6],[1,4,6],[2,5,6]]}" },
    { label: "Long run: 6 nodes and 9 edges", input: "{\"n\":6,\"edges\":[[0,1,5],[3,2,6],[0,5,1],[5,4,2],[0,5,3],[3,4,4],[2,1,1],[5,4,6],[0,5,5]]}" },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const states = {}
    step.decisions.forEach((d, i) => { if (d === true) states[i] = 'chosen'; else if (d === false) states[i] = 'rejected' })
    if (step.current >= 0) states[step.current] = 'active'
    return <>
      <WeightedGraphView {...wgraphState({
        labels: Array.from({ length: run.input.n }, (_, i) => String(i)),
        edges: run.input.edges, dist: step.dist, active: -1, edgeStates: states,
        title: 'Graph (green = on a shortest path, red dashed = not)',
      }).wgraph} />
      <IndexedSequence label="Edges (index, a-b, weight)" length={run.input.edges.length} active={step.current}
        valueAt={i => `${run.input.edges[i][0]}-${run.input.edges[i][1]} (${run.input.edges[i][2]})`}
        roleAt={i => (step.decisions[i] === true ? 'on path' : step.decisions[i] === false ? 'off path' : '')} />
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function EdgesOnShortestPaths() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>An edge a-b can be used in the forward or the backward direction. It is on a shortest path only when going from node 0 to a and from b to node n-1 costs exactly the shortest total minus the edge weight.</p>
  </>} />
}
