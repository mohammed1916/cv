import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the root and work up from the leaves.' },
    { id: 'visit', label: 'Check node', description: 'Children first, then decide whether this node is a removable leaf.' },
    { id: 'remove', label: 'Remove leaf', description: 'A leaf with the target value is removed, which can expose its parent.' },
    { id: 'done', label: 'Result', description: 'Report the remaining tree.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with root (level-order array, values 1 to 4, null for missing) and target (1 to 4) (JSON)',
  url: 'https://leetcode.com/problems/delete-leaves-with-a-given-value/',
  complexity: 'O(n) time and O(h) stack space for n nodes. The visualization caps the tree at 15 entries.',
  question: "Remove every leaf that equals a target value, repeating as new leaves appear.",
  approaches: [
    { name: "Post-order removal", intuition: "Process children first, so a parent becomes a leaf only after its children are decided.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Target three path', input: '{"root":[3,1,4,null,2,3,null],"target":3}' },
    { label: 'Root equals target', input: '{"root":[1,3,2,1,null,4],"target":1}' },
    { label: "Single node equal to target", input: "{\"root\":[2],\"target\":2}" },
    { label: "Every node equal to target", input: "{\"root\":[3,3,3,3,3,3,3],\"target\":3}" },
    { label: "Fifteen nodes, target four", input: "{\"root\":[1,2,3,4,1,2,3,4,1,2,3,4,1,2,3],\"target\":4}" },
    { label: "Long run: fifteen random entries", input: "{\"root\":[3,2,3,1,4,2,null,3,1,3,null,4,null,4,null],\"target\":2}" },
  ],
}

export default function DeleteLeavesGivenValue() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => {
    const roles = {}
    step.pruned.forEach(id => { roles[id] = 'pruned' })
    if (step.active !== null) roles[step.active] = 'active'
    return <>
      <BinaryTreeLane title="Tree before deletion" root={run.display} roles={roles} />
      <output aria-label="Result so far">{`Remaining in level order: ${JSON.stringify(step.phase === 'done' ? run.result : '(in progress)')}`}</output>
    </>
  }} renderReasoning={() => <>
    <p>A node can only be removed after its children have been decided, because removing a leaf may turn its parent into a new leaf.</p>
    <p>The walk goes bottom-up, so one pass removes every chain of target-valued nodes.</p>
  </>} />
}
