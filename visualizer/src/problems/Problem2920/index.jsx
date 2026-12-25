import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Root', description: 'Start at the root with no halvings above it.' },
    { id: 'keep', label: 'Keep', description: 'Take coins minus k; the subtree is not halved.' },
    { id: 'halve', label: 'Halve', description: 'Take half the coins; every node below has its coins halved.' },
    { id: 'done', label: 'Complete', description: 'Report the maximum points.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with n, edges, coins and k, for example {"n": 4, "edges": [[0,1],[1,2],[2,3]], "coins": [10,10,3,3], "k": 5}',
  url: 'https://leetcode.com/problems/maximum-points-after-collecting-coins-from-all-nodes/',
  complexity: 'O(n * log C) states for coins up to C. The visualization caps n at 15.',
  question: "Collect coins from all nodes of a tree, where each node's coins can be taken in full or halved repeatedly, and maximize the points.",
  approaches: [
    { name: "Tree dynamic programming over halvings", intuition: "Define the best total for each subtree with the number of halvings already applied above it.", time: "O(n log C)", space: "O(n log C)" },
    { name: "Brute force over choices per node", intuition: "Try each choice at every node.", time: "exponential", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":4,"edges":[[0,1],[1,2],[2,3]],"coins":[10,10,3,3],"k":5}' },
    { label: 'Example 2', input: '{"n":3,"edges":[[0,1],[0,2]],"coins":[8,4,4],"k":0}' },
    { label: 'Two nodes', input: '{"n":2,"edges":[[0,1]],"coins":[5,5],"k":0}' },
    { label: 'Equal coins', input: '{"n":3,"edges":[[0,1],[0,2]],"coins":[4,4,4],"k":4}' },
    { label: 'Largest coins and k', input: '{"n":2,"edges":[[1,0]],"coins":[10000,10000],"k":10000}' },
    { label: 'Zero coins', input: '{"n":2,"edges":[[0,1]],"coins":[0,0],"k":0}' },
    { label: 'Long run: 15 nodes', input: '{"n":15,"edges":[[0,1],[0,2],[1,3],[1,4],[2,5],[3,6],[6,7],[2,8],[6,9],[0,10],[8,11],[6,12],[4,13],[6,14]],"coins":[7598,7658,2789,5103,7463,8022,873,2982,4335,5937,6207,8602,9045,537,1358],"k":2500}' },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Coins" length={run.input.n} valueAt={index => run.input.coins[index]} active={step.node} roleAt={index => (index === step.node ? step.phase : '')} />
    <output aria-label="Halvings above node">{step.node >= 0 ? `Node ${step.node}: ${step.halvings} halvings above it, subtree best ${step.total}` : `Total ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function CoinHalving() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Choosing the second way for a node halves its own coins and every coin count below it, so the tree DP tracks how many halvings sit above each node.</p>
    <p>Coin counts reach zero after about log2(max coins) halvings, so the state space stays small.</p>
  </>} />
}
