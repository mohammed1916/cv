import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set up with every node unseen.' },
    { id: 'walk', label: 'Walk', description: 'Follow outgoing edges and mark the nodes on this walk.' },
    { id: 'cycle', label: 'Cycle', description: 'A cycle gives each of its nodes the cycle length.' },
    { id: 'unwind', label: 'Unwind', description: 'Nodes before the cycle take one more than the node they point to.' },
    { id: 'done', label: 'Complete', description: 'Report the visited count for every node.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Edges as JSON, where edges[i] is the node that i points to, e.g. {"edges": [1,2,0,0]}',
  url: 'https://leetcode.com/problems/count-visited-nodes-in-a-directed-graph/',
  complexity: 'O(n) time and O(n) space, since every node is walked and answered once.',
  question: "For a directed graph where each node has one outgoing edge, count how many distinct nodes are visited starting from each node.",
  approaches: [
    { name: "Cycle detection with memoized counts", intuition: "Walk each path, and when it reaches a finished node reuse its count; a cycle gets the cycle length.", time: "O(n)", space: "O(n)" },
    { name: "Walk each start to the end", intuition: "Follow the edges from each start while recording visited nodes.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"edges": [1,2,0,0]}' },
    { label: 'Example 2', input: '{"edges": [1,2,3,4,0]}' },
    { label: "Two nodes pointing at each other", input: "{\"edges\":[1,0]}" },
    { label: "Four-node cycle", input: "{\"edges\":[1,2,3,0]}" },
    { label: "One cycle through 12 nodes", input: "{\"edges\":[1,2,3,4,5,6,7,8,9,10,11,0]}" },
    { label: "Long run: 12 random edges", input: "{\"edges\":[4,3,3,5,6,6,7,1,3,6,6,2]}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => (
    <>
      <IndexedSequence label="Visited count per node (0 means not yet answered)" length={run.input.edges.length}
        valueAt={i => step.ans[i]} active={step.node ?? -1} roleAt={i => (step.path.includes(i) ? 'on-walk' : '')} />
      <output aria-label="Current walk">{`Current walk: ${step.path.length ? step.path.join(' -> ') : '(none)'}`}</output>
      <p>{step.message}</p>
    </>
  )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function CountVisitedNodes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => (
    <>
      <p>Each node has one outgoing edge, so the nodes reached from a start form a path that either ends in a cycle or reaches a node already answered.</p>
      <p>The number of distinct nodes from a node on a cycle is the cycle length, and any node before the cycle is one more than the node it points to.</p>
    </>
  )} />
}
