import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a best length of zero.' },
    { id: 'measure', label: 'Runs', description: 'For each node, measure zigzags that start left and that start right.' },
    { id: 'done', label: 'Complete', description: 'Report the longest zigzag in edges.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Level-order binary tree (JSON object with tree)',
  url: 'https://leetcode.com/problems/longest-zigzag-path-in-a-binary-tree/',
  complexity: 'O(n) time and O(h) recursion space. The visualization caps the tree at 15 nodes.',
  question: "Find the longest zigzag path in a binary tree.",
  approaches: [
    { name: "Depth-first with direction", intuition: "Carry the last direction taken and extend the zigzag when it alternates.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Zigzag of two edges', input: '{"tree":[1,2,3,null,null,4,5]}' },
    { label: 'Staircase, four edges', input: '{"tree":[1,2,null,null,3,4,null,null,5]}' },
    { label: "Single root", input: "{\"tree\":[0]}" },
    { label: "Both sides tie at one", input: "{\"tree\":[1,2,3]}" },
    { label: "Full fifteen nodes", input: "{\"tree\":[0,1,2,3,4,5,6,7,8,9,0,1,2,3,4]}" },
    { label: "Long run: 15 entries with gaps", input: "{\"tree\":[5,2,7,7,4,3,8,2,8,null,null,6,9,0,2]}" },
  ],
}

export default function LongestZigZagPath() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => {
    const roles = {}
    if (step.current !== null) roles[step.current] = 'active'
    const tags = {}
    Object.entries(step.runs).forEach(([id, run2]) => { tags[id] = `L${run2.leftRun} R${run2.rightRun}` })
    return <>
      <BinaryTreeLane title="Tree (zigzag lengths)" root={run.root} roles={roles} tags={tags} />
      <output aria-label="Best zigzag">{`Best zigzag so far: ${step.best} edges`}</output>
    </>
  }} renderReasoning={() => <>
    <p>A zigzag path alternates directions, so the best path through a node either starts with a left move or with a right move. Each run is one plus the opposite run of the child it enters.</p>
    <p>Combining these two runs at every node in one bottom-up pass gives the longest zigzag without retracing any path.</p>
  </>} />
}
