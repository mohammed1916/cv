import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The ant begins on the boundary.' },
    { id: 'move', label: 'Move', description: 'Add the step to the position.' },
    { id: 'return', label: 'Return', description: 'The ant is back at zero, so the count rises.' },
    { id: 'done', label: 'Complete', description: 'Report the number of returns.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (steps from -10 to 10)',
  url: 'https://leetcode.com/problems/ant-on-the-boundary/',
  complexity: 'O(n) time and O(1) space. The visualization caps the steps at 30.',
  question: "Count how many times an ant returns to the boundary after moving by given steps.",
  approaches: [
    { name: "Running position", intuition: "Add each step to a running position and count the times it lands on zero.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[2,3,-5]}' },
    { label: 'Example 2', input: '{"nums":[3,2,-3,-4]}' },
    { label: 'Single step', input: '{"nums":[5]}' },
    { label: 'Repeated returns', input: '{"nums":[1,-1,1,-1]}' },
    { label: 'Largest steps: 30 steps', input: '{"nums":[10,-10,10,-10,10,-10,10,-10,10,-10,10,-10,10,-10,10,-10,10,-10,10,-10,10,-10,10,-10,10,-10,10,-10,10,-10]}' },
    { label: 'Never returns', input: '{"nums":[1,2,3]}' },
    { label: 'Long run: 30 steps', input: '{"nums":[6,-4,2,7,-1,5,9,-6,7,-4,-8,-8,-8,4,1,2,9,2,-3,-5,9,7,-5,0,-2,5,4,-4,3,-7]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Steps" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index} />
    <output aria-label="Position">{`Position ${step.position}, returns ${step.returns}`}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function AntOnBoundary() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Only the position after a whole step counts. An ant that crosses the boundary in the middle of a step is not counted there.</p>
  </>} />
}
