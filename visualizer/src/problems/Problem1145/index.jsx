import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Count', description: 'Count all nodes; Player 1 colors x.' },
    { id: 'locate', label: 'Split', description: 'Node x divides the rest of the tree into three regions.' },
    { id: 'compare', label: 'Compare', description: 'The largest region decides whether Player 2 can win.' },
    { id: 'done', label: 'Complete', description: 'Report the result.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a level-order tree and x, for example {"tree":[1,2,3],"x":1}',
  url: 'https://leetcode.com/problems/binary-tree-coloring-game/',
  complexity: 'O(n) time and O(h) stack space. The visualization caps input at 15 nodes.',
  question: "Decide whether the second player can choose a node that guarantees a win in a tree-colouring game.",
  intuition: 'We count the nodes on each side of x, and repeat the count for every node until the largest side can be compared with half the tree.',
  approaches: [
    { name: "Subtree size counts", intuition: "Compute the sizes of the subtrees around the first player's node; the second player wins when one part exceeds half the nodes.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"tree":[1,2,3,4,5,6,7,8,9,10,11],"x":3}' },
    { label: 'Small tree', input: '{"tree":[1,2,3],"x":1}' },
    { label: 'Single node', input: '{"tree":[1],"x":1}' },
    { label: 'Largest value is the right child', input: '{"tree":[2,1,3],"x":3}' },
    { label: 'Left-leaning chain', input: '{"tree":[3,2,null,1],"x":1}' },
    { label: 'Long run: 15 nodes', input: '{"tree":[11,1,12,13,14,4,6,8,5,3,7,10,15,9,2],"x":6}' },
  ],
}

export default function BinaryTreeColoringGame() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const roles = {}
    Object.entries(step.regions || {}).forEach(([name, ids]) => {
      const role = name === 'left' ? 'visited' : name === 'right' ? 'match' : 'pruned'
      ids.forEach(id => { roles[id] = role })
    })
    if (step.node !== null) roles[step.node] = 'active'
    const sizes = step.sizes
    return <>
      <BinaryTreeLane title="Tree" root={run.root} roles={roles} tags={step.node !== null ? { [step.node]: 'x' } : {}} />
      <output aria-label="Regions">{sizes ? `Left ${sizes.left} · Right ${sizes.right} · Parent side ${sizes.parent}` : 'Regions appear once x is found.'}</output>
    </>
  }} renderReasoning={() => <>
    <p>Player 1 colors x. Player 2 must take a neighbor of x, and each player then grows only from nodes they own, so the tree behaves as three separate regions.</p>
    <p>The second player wins if the largest region holds more than half of the nodes, since that region can be taken whole.</p>
  </>} />
}
