import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No subarray has been checked yet.' },
    { id: 'start-index', label: 'Start index', description: 'Begin growing subarrays at this index.' },
    { id: 'extend', label: 'Extend', description: 'Include the next value and update the OR.' },
    { id: 'hit', label: 'Reaches k', description: 'The OR is at least k, so this length is a candidate.' },
    { id: 'done', label: 'Complete', description: 'Report the shortest length, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (1 to 30 values, 0 to 255) and k (1 to 255), e.g. {"nums":[1,2,3],"k":2}',
  url: 'https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-i/',
  complexity: 'O(n^2) time and O(1) space. The visualization caps the input at 30 values.',
  question: "Find the length of the shortest subarray whose bitwise OR is at least k.",
  approaches: [
    { name: "Extend from every start", intuition: "For each start, grow the OR one value at a time until it reaches k, and keep the shortest length seen.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Four values, k seven', input: '{"nums":[10,6,12,1],"k":7}' },
    { label: 'Three values, k 21', input: '{"nums":[16,5,8],"k":21}' },
    { label: "Single value", input: "{\"nums\":[7],\"k\":7}" },
    { label: "Equal values", input: "{\"nums\":[4,4,4],\"k\":4}" },
    { label: "Largest values and k", input: "{\"nums\":[255,0,255,0,255,0,255,0,255,0,255,0,255,0,255,0,255,0,255,0,255,0,255,0,255,0,255,0,255,0],\"k\":255}" },
    { label: "Long run: 30 values", input: "{\"nums\":[138,97,76,59,94,37,64,159,114,41,116,67,198,109,232,39,90,241,156,75,46,181,144,175,66,185,196,83,150,253],\"k\":78}" },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { nums } = run.input
    const roleOf = i => (i === step.start ? 'l' : i === step.end ? 'r' : step.start < i && i < step.end ? 'subarray' : '')
    return <>
      <IndexedSequence label="Values" length={nums.length} valueAt={i => nums[i]} active={Math.max(step.end, step.start, 0)} roleAt={roleOf} />
      <output aria-label="Subarray OR">{`Subarray ${step.start}-${step.end}, OR ${step.or}, target k ${run.input.k}, best ${step.best ?? 'none'}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ShortestSubarrayOrI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each start index grows its subarray one value at a time. The OR never decreases as the subarray grows, so the first end that reaches k is the shortest for that start.</p>
    <p>Comparing those lengths over all starts gives the answer.</p>
  </>} />
}
