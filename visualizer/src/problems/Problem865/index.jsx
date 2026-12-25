import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Input', description: 'Plan the post-order pass.' },
    { id: 'enter', label: 'Enter node', description: 'Recurse into the children.' },
    { id: 'combine', label: 'Combine', description: 'Compare child depths and pick the candidate.' },
    { id: 'done', label: 'Complete', description: 'The answer subtree.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Level-order tree (JSON, null for missing, up to 30 nodes)',
  url: 'https://leetcode.com/problems/smallest-subtree-with-all-the-deepest-nodes/',
  complexity: 'O(n) time, O(h) recursion space; every node is processed once.',
  question: "Return the smallest subtree that contains every deepest node of a binary tree.",
  approaches: [
    { name: "Post-order depth and LCA", intuition: "Return each subtree's depth and its root; if both children reach the same depth, the current node is the answer.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Seven-node tree', input: '[5,3,8,1,4,null,9]' },
    { label: 'Single node', input: '[1]' },
    { label: 'Deepest only on one side', input: '[0,1,3,null,2]' },
    { label: 'Skewed', input: '[1,2,null,3,null,4]' },
    { label: 'Left child only', input: '[1,2]' },
    { label: 'Full thirty nodes', input: '[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30]' },
    { label: 'Largest level-order values', input: '[40,39,38,null,null,37,36]' },
    { label: 'Long run: random tree', input: '[36,null,19,null,38,null,null]' },
  ],
}

export default function SmallestSubtreeDeepest() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const roles = {}
    for (const id of step.done ?? []) roles[id] = 'visited'
    for (const id of step.subtree ?? []) roles[id] = 'match'
    if (step.candidate !== null && step.candidate !== undefined && step.phase === 'combine') roles[step.candidate] = 'match'
    if (step.current !== null && step.current !== undefined) roles[step.current] = 'active'
    return <>
      <BinaryTreeLane title="Tree (hN = height of finished subtree)" root={run.root} roles={roles} tags={step.heights ?? {}} />
      {step.phase === 'done' && <output aria-label="Answer">Answer subtree root {run.result}: [{run.resultSubtree.join(', ')}]</output>}
    </>
  }} renderReasoning={() => <>
    <p><strong>Return pair:</strong> dfs gives (height, lowest node holding all deepest nodes of this subtree).</p>
    <p><strong>Deeper side wins:</strong> if one child is taller, every deepest node lives there, so its candidate is still correct. If heights tie, the deepest nodes split between both sides and only the current node contains them all.</p>
  </>} />
}
