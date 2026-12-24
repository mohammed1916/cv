import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import LayeredCostView from './LayeredCostView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Source', description: 'The source starts at cost 0 with no free hops used.' },
    { id: 'pop', label: 'Settle', description: 'Take the cheapest unsettled state.' },
    { id: 'pay', label: 'Pay', description: 'Relax an outgoing edge at full cost.' },
    { id: 'free', label: 'Free hop', description: 'Relax the same edge at no cost, one more free hop used.' },
    { id: 'done', label: 'Result', description: 'Report the cheapest destination cost, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, edges ([from, to, weight]), source, destination and k',
  url: 'https://leetcode.com/problems/find-shortest-path-with-k-hops/',
  complexity: 'O(n^2 * k + n * k * m) time with a linear scan for the cheapest state, and O(n * k) space for the cost table, for m directed edges. The visualization caps n at 8, edges at 16 and k at 6.',
  question: "Given a graph and k, find the shortest path from start to target that uses at most k special hops, where a hop skips one edge.",
  approaches: [
    { name: "Layered Dijkstra", intuition: "Track the cost of each node for each number of hops used.", time: "O(n * k * m)", space: "O(n * k)" },
  ],
  examples: [
    { label: 'Free hop on the costly leg', input: '{"n":5,"edges":[[0,1,4],[1,2,7],[0,3,1],[3,2,9],[2,4,2],[1,4,8]],"source":0,"destination":4,"k":1}' },
    { label: 'Unreachable', input: '{"n":3,"edges":[[0,1,2]],"source":2,"destination":0,"k":2}' },
    { label: 'Chain with two free hops', input: '{"n":4,"edges":[[0,1,3],[1,2,3],[2,3,3]],"source":0,"destination":3,"k":2}' },
    { label: 'Single node', input: '{"n":1,"edges":[],"source":0,"destination":0,"k":0}' },
    { label: 'Zero-weight tie', input: '{"n":3,"edges":[[0,1,0],[1,2,0],[0,2,0]],"source":0,"destination":2,"k":0}' },
    { label: 'Costly chain, no free hops', input: '{"n":4,"edges":[[0,1,9],[1,2,9],[2,3,9]],"source":0,"destination":3,"k":0}' },
    { label: 'Long run: 8 nodes, 16 edges', input: '{"n":8,"edges":[[0,3,7],[1,2,2],[2,3,9],[3,1,4],[4,2,1],[5,1,6],[6,2,3],[7,1,8],[0,2,5],[2,1,0],[4,3,7],[6,3,2],[1,6,9],[3,6,4],[5,0,1],[7,0,6]],"source":0,"destination":7,"k":6}' },
  ],
}

const renderVisual = ({ run, step }) => <LayeredCostView run={run} step={step} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function FindShortestPathWithKHops() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Each node is split into one state per number of free hops already used. A free edge moves to the next column at the same cost; a paid edge stays in its column.</p>
    </>} />
}
