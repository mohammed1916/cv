import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set up distance tables for both starts.' },
    { id: 'walk', label: 'Walk', description: 'Follow each node’s single outgoing edge and record the steps.' },
    { id: 'compare', label: 'Compare', description: 'Keep the shared node with the smallest farther distance.' },
    { id: 'done', label: 'Complete', description: 'Report the closest shared node, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Edges and two start nodes as JSON, e.g. {"edges": [2,2,3,-1], "first": 0, "second": 1}',
  url: 'https://leetcode.com/problems/find-closest-node-to-given-two-nodes/',
  complexity: 'O(n) time and O(n) space, since each node has one outgoing edge.',
  question: "In a graph where each node has at most one outgoing edge, find the node reachable from two given nodes with the smallest maximum distance.",
  approaches: [
    { name: "Follow edges from both nodes", intuition: "Compute the distance from each start node along its edges, then pick the common node with the smallest maximum.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: four nodes, starts 2 and 3', input: '{"edges": [1,3,0,-1], "first": 2, "second": 3}' },
    { label: 'Own: four nodes, starts 1 and 3', input: '{"edges": [3,-1,1,2], "first": 1, "second": 3}' },
    { label: 'Two nodes in a chain', input: '{"edges":[1,-1],"first":0,"second":1}' },
    { label: 'No shared node', input: '{"edges":[1,0,-1,-1],"first":2,"second":3}' },
    { label: 'Same start node', input: '{"edges":[1,2,0],"first":0,"second":0}' },
    { label: 'Longest chain, 12 nodes', input: '{"edges":[1,2,3,4,5,6,7,8,9,10,11,-1],"first":0,"second":5}' },
    { label: 'Long run: 12 nodes', input: '{"edges":[-1,-1,-1,6,1,6,-1,-1,-1,-1,-1,0],"first":11,"second":2}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const fromFirst = step.fromFirst
    const fromSecond = step.fromSecond
    return <>
      <IndexedSequence label="Outgoing edge of each node" length={run.input.edges.length} valueAt={i => run.input.edges[i]} active={step.node ?? -1} />
      <table aria-label="Steps from each start">
        <thead><tr><th>Node</th><th>From first</th><th>From second</th></tr></thead>
        <tbody>{run.input.edges.map((_, node) => (
          <tr key={node} className={node === step.best ? 'is-current' : ''}>
            <td>{node}</td><td>{fromFirst[node] < 0 ? '-' : fromFirst[node]}</td><td>{fromSecond[node] < 0 ? '-' : fromSecond[node]}</td>
          </tr>
        ))}</tbody>
      </table>
      <output aria-label="Current step">{step.message}</output>
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function ClosestSharedNode() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => (
    <>
      <p>With one outgoing edge per node, the nodes reached from a start form a single path, so each distance is found by one walk.</p>
      <p>A shared node is judged by the larger of its two distances, because the meeting point must be reachable from both starts in that many steps.</p>
    </>
  )} />
}
