import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the leaves.' },
    { id: 'visit', label: 'Surplus', description: 'Coins that must cross each edge above this node.' },
    { id: 'done', label: 'Complete', description: 'Report the total moves.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Coins per node (JSON level order)',
  url: 'https://leetcode.com/problems/distribute-coins-in-binary-tree/',
  complexity: 'O(n) time and O(h) stack space. The visualization caps input at 15 nodes.',
  question: "Each node of a binary tree holds some coins; find the fewest moves so that every node holds exactly one coin.",
  intuition: 'We check each node from the leaves upward and repeat, carrying each surplus to its parent, until the root is reached.',
  approaches: [
    { name: "Post-order excess flow", intuition: "Each subtree's excess is its coins minus its size; the moves through an edge equal the absolute excess of the child's subtree.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Own: root with two children', input: '[1,0,2]' },
    { label: 'Own: root with one empty child', input: '[2,null,0]' },
    { label: 'Single node with one coin', input: '[1]' },
    { label: 'Coins moved to a leaf', input: '[0,0,3]' },
    { label: 'Equal coins everywhere', input: '[1,1,1]' },
    { label: 'Fifteen nodes, all coins at the root', input: '[15,0,0,0,0,0,0,0,0,0,0,0,0,0,0]' },
    { label: 'Long run: 15 nodes', input: '[2,1,2,1,2,1,0,0,2,1,0,1,1,1,0]' },
  ],
}

export default function DistributeCoins() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const roles = {}
    const tags = {}
    if (step.node !== null) roles[step.node] = 'active'
    return <>
      <BinaryTreeLane title="Tree" root={run.root} roles={roles} tags={tags} note={`moves: ${step.moves}`} />
      <output aria-label="Moves">{step.message}</output>
    </>
  }} renderReasoning={() => <>
    <p>Consider the edge above a node. If the subtree below it has a surplus of coins, that surplus must cross the edge; a deficit must be filled from above. Either way, the edge is crossed |surplus| times.</p>
    <p>Summing |surplus| over all edges gives the minimum moves.</p>
  </>} />
}
