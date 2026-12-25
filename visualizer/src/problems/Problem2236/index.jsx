import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import RootedTreeDiagram from '../../components/shared/RootedTreeDiagram'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2236',
  phases: [
    { id: 'setup', label: 'Tree', description: 'Read the root and its two children.' },
    { id: 'compare', label: 'Compare', description: 'Compare the root with the sum of the children.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"root": 9, "left": 2, "right": 7}',
  url: 'https://leetcode.com/problems/root-equals-sum-of-children/',
  complexity: 'O(1) time and O(1) space for the three-node tree.',
  question: "Check whether a tree's root value equals the sum of its two children's values.",
  approaches: [
    { name: "Direct comparison", intuition: "Read the root and the two children and compare the root with their sum.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Near match fails', input: '{"root":7,"left":3,"right":3}' },
    { label: 'Signed children cancel', input: '{"root":0,"left":5,"right":-5}' },
    { label: 'Negative children', input: '{"root":-8,"left":-3,"right":-5}' },
    { label: 'All zeros', input: '{"root":0,"left":0,"right":0}' },
    { label: 'Values at the limit', input: '{"root":100,"left":100,"right":0}' },
    { label: 'One child matches', input: '{"root":4,"left":4,"right":1}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <RootedTreeDiagram title="Three-node tree" root={step.tree} roles={step.roles} />
    <ul aria-label="Node values">
      <li>{`root ${run.input.root}`}</li>
      <li>{`left ${run.input.left}`}</li>
      <li>{`right ${run.input.right}`}</li>
    </ul>
    <output aria-label="Sum check">{step.sum === null ? 'children not added yet' : `${run.input.left} + ${run.input.right} = ${step.sum}`}</output>
    <p role="status">{step.message}</p>
  </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function RootSumOfChildren() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
      renderOverview={() => <OverviewVisual />}
    <p>The check needs only the three values. Add the two children and compare the sum with the root.</p>
  </>} />
}
