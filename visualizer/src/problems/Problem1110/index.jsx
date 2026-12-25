import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty forest and the root.' },
    { id: 'visit', label: 'Walk node', description: 'Decide whether this node is deleted and pass that on to its children.' },
    { id: 'backtrack', label: 'Backtrack', description: 'A deleted node returns nothing, so its parent drops the link and the walk climbs back up.' },
    { id: 'root', label: 'New tree', description: 'A kept node whose parent was deleted becomes the root of a new tree.' },
    { id: 'done', label: 'Forest', description: 'Report the roots of the remaining trees.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with root (level-order array of distinct values 1 to 15) and to_delete (up to 6 distinct values) (JSON)',
  url: 'https://leetcode.com/problems/delete-nodes-and-return-forest/',
  complexity: 'O(n) time for n nodes, plus O(d) for the delete set. The visualization caps the tree at 15 entries.',
  intuition: 'We walk the tree and repeat one step for each node until every node is visited; each surviving node below a deleted parent starts a new tree.',
  question: "Delete the nodes with the given values from a tree and return the remaining trees as a forest.",
  approaches: [
    { name: "DFS with new roots", intuition: "Walk down; when a node is deleted, each of its surviving children becomes a new root.", time: "O(n)", space: "O(h + n)" },
  ],
  examples: [
    { label: 'Delete an inner pair', input: '{"root":[9,5,12,3,7,10,15],"to_delete":[5,12]}' },
    { label: 'Delete a leaf', input: '{"root":[10,6,11,null,2,9],"to_delete":[2]}' },
    { label: 'Single node deleted', input: '{"root":[5],"to_delete":[5]}' },
    { label: 'Nothing deleted', input: '{"root":[2,1,3],"to_delete":[]}' },
    { label: 'Root and both children deleted', input: '{"root":[1,2,3],"to_delete":[1,2,3]}' },
    { label: 'Long run: 15 nodes, 6 deletions', input: '{"root":[6,4,3,14,15,12,9,13,8,1,5,7,2,10,11],"to_delete":[4,12,7,2,11,1]}' },
  ],
}

export default function DeleteNodesReturnForest() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const roles = {}
    step.deleted.forEach(id => { roles[id] = 'pruned' })
    step.roots.forEach(id => { roles[id] = 'match' })
    if (step.active !== null) roles[step.active] = 'active'
    return <>
      <BinaryTreeLane title="Tree (deleted values are pruned)" root={run.display} roles={roles} />
      <output aria-label="Forest so far">{`Tree roots so far: ${step.roots.map(id => `node ${id}`).join(', ') || 'none'}`}</output>
    </>
  }} renderReasoning={() => <>
    <p>Deleting a node splits the tree: its surviving children each become the root of a separate tree.</p>
    <p>A single top-down walk records which nodes start a new tree, so every surviving node is reported exactly once.</p>
  </>} />
}
