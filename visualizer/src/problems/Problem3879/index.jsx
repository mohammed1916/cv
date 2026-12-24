import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem3879View from './Problem3879View'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3879,
  phases: [
    { id: 'start', label: 'Start', description: 'Pick a start node, or report the setup.' },
    { id: 'enter', label: 'Extend', description: 'Add this node to the path if its value is new.' },
    { id: 'blocked', label: 'Repeat', description: 'The value already appears on the path.' },
    { id: 'best', label: 'Best', description: 'This path beats the best sum so far.' },
    { id: 'leave', label: 'Back up', description: 'Remove the node and try another branch.' },
    { id: 'done', label: 'Result', description: 'Report the best distinct-value path sum.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with tree: level-order values with null for empty slots',
  url: 'https://leetcode.com/problems/maximum-distinct-path-sum-in-a-binary-tree/',
  complexity: 'O(n^2) time and O(n) space: each start node drives one depth first search over the tree. The visualization caps the tree at 12 nodes.',
  question: "Find the largest sum of a simple downward path in a binary tree whose values are all distinct.",
  approaches: [
    { name: "Depth-first search from every node", intuition: "Grow simple paths from every node and refuse any path that repeats a value.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed signs', input: '{"tree":[4,-2,6,1,null,5,-7]}' },
    { label: 'Repeated values', input: '{"tree":[1,1,1]}' },
    { label: 'Single node', input: '{"tree":[0]}' },
    { label: 'Equal values', input: '{"tree":[5,5,5]}' },
    { label: 'Extreme values, 12 nodes', input: '{"tree":[-9,9,-9,9,-9,9,-9,9,-9,9,-9,9]}' },
    { label: 'Long run: 12 nodes', input: '{"tree":[5,-6,-5,-7,-8,-9,0,-5,5,-8,5,-3]}' },
  ],
}

const renderTrace = ({ run, step }) => <Problem3879View run={run} step={step} />

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function Problem3879Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} template={template} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A path in a tree is unique between its two ends, so growing paths from every start node and refusing repeated values reaches every candidate.</p>
  </>} />
}
