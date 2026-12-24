import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import IndexedSequence from '../../components/shared/IndexedSequence'
import WeightedGraphView from '../../components/shared/WeightedGraphView'
import { wgraphState } from '../../components/shared/wgraphModel.js'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '1514',
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the start node with probability 1.' },
    { id: 'settle', label: 'Settle node', description: 'Expand the most likely node and multiply along its edges.' },
    { id: 'done', label: 'Complete', description: 'Report the best probability found for the end node.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Graph {"n", "edges": [[a, b, p], ...], "start", "end"} (JSON)',
  url: 'https://leetcode.com/problems/path-with-maximum-probability/',
  complexity: 'O((V + E) log V) time. The visualization caps input at 6 nodes and 8 edges.',
  question: "Find the path with the highest product of edge success probabilities from a start to an end node.",
  approaches: [
    { name: "Max-probability Dijkstra", intuition: "Use a max-heap and expand the most probable node, multiplying probabilities along edges.", time: "O((V + E) log V)", space: "O(V + E)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":3,"edges":[[0,1,0.5],[1,2,0.5],[0,2,0.2]],"start":0,"end":2}' },
    { label: 'Chain', input: '{"n":4,"edges":[[0,1,0.9],[1,3,0.9],[0,3,0.5]],"start":0,"end":3}' },
    { label: 'Direct edge', input: '{"n":2,"edges":[[0,1,0.4]],"start":0,"end":1}' },
    { label: 'Unreachable end', input: '{"n":3,"edges":[[0,1,0.9]],"start":0,"end":2}' },
    { label: 'Certain and impossible links', input: '{"n":4,"edges":[[0,1,1],[1,2,0],[2,3,1],[0,3,0]],"start":0,"end":3}' },
    { label: 'Long run: 6 nodes', input: '{"n":6,"edges":[[0,1,0.52],[1,2,0.87],[2,3,0.72],[3,4,0.95],[4,5,0.74],[0,5,0.6],[2,4,0.84]],"start":0,"end":5}' },
  ],
}

export default function MaximumProbabilityPath() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <WeightedGraphView {...wgraphState({
      labels: Array.from({ length: run.input.n }, (_, i) => String(i)),
      edges: run.input.edges, dist: step.best, settled: step.settled, active: step.node,
      title: 'Undirected graph (best probability so far; edge labels are probabilities)',
    }).wgraph} />
    <IndexedSequence label="Best probability per node" length={run.input.n} active={step.node} valueAt={i => Number(step.best[i].toFixed(4))} />
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Probabilities of independent edges multiply, and multiplying never increases a value. That is what lets a best-first search settle each node once, as in Dijkstra with products in place of sums.</p>
  </>} />
}
