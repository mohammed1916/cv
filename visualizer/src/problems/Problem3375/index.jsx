import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Check', description: 'Check that no value is below k.' },
    { id: 'level', label: 'Level', description: 'Each distinct value above k costs one operation.' },
    { id: 'stuck', label: 'Impossible', description: 'A value below k cannot be raised.' },
    { id: 'done', label: 'Complete', description: 'Report the number of operations.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (1 to 12 integers from 1 to 10) and k, for example {"nums":[5,2,5,4,5],"k":2}',
  url: 'https://leetcode.com/problems/minimum-operations-to-make-array-values-equal-to-k/',
  complexity: 'O(n) time for the checks and the distinct count. The visualization caps the array at 12 numbers.',
  question: "Find the fewest operations that make every value in an array equal to k, where each operation removes the values in a chosen range.",
  approaches: [
    { name: "Check values and count distinct", intuition: "Check that every value is at least k, then count the distinct values above k.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five values, k five', input: '{"nums":[4,9,2,7,3],"k":5}' },
    { label: 'Example 2', input: '{"nums":[3,1],"k":2}' },
    { label: 'Single number', input: '{"nums":[1],"k":1}' },
    { label: 'Equal values equal k', input: '{"nums":[4,4,4,4],"k":4}' },
    { label: 'Largest values and k', input: '{"nums":[10,10,10,10,10,10,10,10,10,10,10,10],"k":10}' },
    { label: 'Long run: 12 numbers', input: '{"nums":[9,10,4,4,2,4,1,9,7,5,8,10],"k":5}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index}
      roleAt={index => {
        const v = run.input.nums[index]
        if (v > run.input.k) return 'above k'
        return v === run.input.k ? 'at k' : 'below k'
      }} />
    <output aria-label="Operations">{`Target k = ${run.input.k}. Operations so far: ${step.count}`}</output>
  </>


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function EqualToK() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>An operation can only lower values, and values below k can never rise, so any value below k makes the task impossible.</p>
    <p>Each distinct value above k needs one operation to bring it down to the next level, so the count is the number of distinct levels above k.</p>
  </>} />
}
