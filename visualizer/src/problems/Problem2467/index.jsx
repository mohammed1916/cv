import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Bob', description: 'Bob walks from his start toward node 0.' },
    { id: 'alice', label: 'Alice', description: 'Alice walks down; a node pays by who arrives first.' },
    { id: 'leaf', label: 'Leaf', description: 'A leaf completes one of Alice’s candidate paths.' },
    { id: 'done', label: 'Complete', description: 'Report the best total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with edges, bob and amount (JSON)',
  url: 'https://leetcode.com/problems/most-profitable-path-in-a-tree/',
  complexity: 'O(n) time and O(n) space. The visualization caps input at 12 nodes.',
  question: "In a tree, Alice starts at the root and Bob at a given node; find Alice's best income on a path to a leaf.",
  approaches: [
    { name: "Bob's timing, then Alice's search", intuition: "Record when Bob reaches each node, then search Alice's paths and pay or receive gates by who arrives first.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Bob starts at a leaf', input: '{"edges":[[0,2],[2,4],[2,5],[5,1],[1,3]],"bob":4,"amount":[-8,6,10,-4,12,2]}' },
    { label: 'Bob at the end of a chain', input: '{"edges":[[1,0],[0,2]],"bob":2,"amount":[-6,-12,8]}' },
    { label: 'Two nodes', input: '{"edges":[[0,1]],"bob":0,"amount":[2,-4]}' },
    { label: 'Equal amounts', input: '{"edges":[[0,1],[0,2]],"bob":2,"amount":[4,4,4]}' },
    { label: 'Largest values', input: '{"edges":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11]],"bob":11,"amount":[10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000]}' },
    { label: 'Long run: 12 nodes', input: '{"edges":[[0,1],[1,2],[1,3],[0,4],[4,5],[0,6],[6,7],[5,8],[7,9],[7,10],[9,11]],"bob":3,"amount":[1214,-3792,-4506,3436,4178,-2042,-1812,-1254,-3228,3816,1968,-4612]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="Amount at each node" length={run.input.amount.length} valueAt={i => run.input.amount[i]} roleAt={i => (i === step.node ? 'Alice' : (run.bobTime[i] !== Infinity ? `Bob at ${run.bobTime[i]}` : ''))} active={step.node} />
  <output aria-label="Best">{`Best total so far: ${step.best ?? '—'}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MostProfitablePath() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Bob's arrival time at a node on his path is his distance from his start, and nodes off that path are never reached by him.</p>
    <p>Alice's arrival time is her depth, so each node pays the full amount, half, or nothing depending on who arrives first.</p>
  </>} />
}
