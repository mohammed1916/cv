import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin the search at the root with an empty path.' },
    { id: 'visit', label: 'Visit node', description: 'Check this node against the target, then try the left side before the right.' },
    { id: 'found', label: 'Found', description: 'The target is reached; its path is the same in the clone.' },
    { id: 'done', label: 'Clone node', description: 'Report the corresponding node in the cloned tree.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with root (level-order array of distinct values 1 to 20) and target (a value in the tree) (JSON)',
  url: 'https://leetcode.com/problems/find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/',
  complexity: 'O(n) time and O(h) stack space. The visualization caps the tree at 15 entries.',
  question: "Find the node in a cloned tree that matches a target node in the original tree.",
  approaches: [
    { name: "Parallel depth-first", intuition: "Walk both trees together and return the clone when the original matches the target.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Deep target on the left', input: '{"root":[4,2,6,1,3,null,8],"target":3}' },
    { label: 'Right then left', input: '{"root":[5,null,9,8],"target":8}' },
    { label: "Single node", input: "{\"root\":[1],\"target\":1}" },
    { label: "Deep target in a clone", input: "{\"root\":[5,3,8,1,4,7,9,null,2],\"target\":2}" },
    { label: "Fifteen nodes", input: "{\"root\":[10,3,14,null,19,2,20,null,null,4,6,null,null,null,12],\"target\":12}" },
    { label: "Long run: fifteen levels with gaps", input: "{\"root\":[10,3,14,null,19,2,null,null,20,null,4,6,null,null,null],\"target\":19}" },
  ],
}

export default function FindCorrespondingNode() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => {
    const roles = {}
    if (step.active !== null) roles[step.active] = step.phase === 'found' || step.phase === 'done' ? 'match' : 'active'
    return <>
      <BinaryTreeLane title="Original tree (the clone has the same shape)" root={run.display} roles={roles} />
      <output aria-label="Path so far">{`Path: ${step.path === '' ? 'root' : step.path}`}</output>
    </>
  }} renderReasoning={() => <>
    <p>The clone is identical in shape, so a node is located in the clone by the same sequence of left and right turns from the root.</p>
    <p>Searching the original yields that sequence, and the matching node in the clone is the answer.</p>
  </>} />
}
