import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Every node begins with an edge score of zero.' },
    { id: 'add', label: 'Add index', description: 'Each node adds its index to the node it points to.' },
    { id: 'scan', label: 'Scan', description: 'Find the highest score, keeping the smaller index on ties.' },
    { id: 'done', label: 'Complete', description: 'Report the winning node.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Edges as JSON, where edges[i] is the node that i points to, e.g. {"edges": [1,0,0,0]}',
  url: 'https://leetcode.com/problems/node-with-highest-edge-score/',
  complexity: 'O(n) time and O(n) space.',
  question: "Each node points to one other node, and each node gains the sum of the labels pointing at it; find the node with the highest score.",
  approaches: [
    { name: "Accumulate edge scores", intuition: "Add each node's index to its target's score, then take the maximum with the smallest index on ties.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: four-node loop', input: '{"edges": [1,2,3,0]}' },
    { label: 'Own: five nodes', input: '{"edges": [1,2,2,4,3]}' },
    { label: 'Two-node cycle', input: '{"edges":[1,0]}' },
    { label: 'Self loops', input: '{"edges":[0,1,2,3]}' },
    { label: 'Cycle of 12', input: '{"edges":[1,2,3,4,5,6,7,8,9,10,11,0]}' },
    { label: 'Long run: 12 edges', input: '{"edges":[3,4,10,7,4,11,7,7,7,9,0,11]}' },
  ],
}

const renderVisualStep = ({ run, step }) => (
    <>
      <IndexedSequence label="Edge score per node" length={run.input.edges.length} valueAt={i => step.score[i]}
        active={step.node ?? -1} roleAt={i => (i === step.best ? 'best' : '')} />
      <output aria-label="Current step">{step.message}</output>
    </>
  );

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function HighestEdgeScore() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => (
    <>
      <p>The edge score of a node is the sum of the indexes of every node that points to it, so it is built by a single pass over the edges.</p>
      <p>Scanning the nodes in increasing order and replacing the best only on a strictly higher score returns the smallest index among ties.</p>
    </>
  )} />
}
