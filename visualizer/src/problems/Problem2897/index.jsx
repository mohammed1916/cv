import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'count', label: 'Bit counts', description: 'Count how many values have each bit set.' },
    { id: 'pack', label: 'Pack', description: 'Build one of the k target values from the bits still available.' },
    { id: 'done', label: 'Complete', description: 'Report the sum of squares.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (values 0 to 255) and k',
  url: 'https://leetcode.com/problems/apply-operations-on-array-to-maximize-sum-of-squares/',
  complexity: 'O(k * 8 + n * 8) time. The visualization caps the array at six values.',
  question: "Apply operations on an array of pair-wise bit exchanges, then choose k values maximizing the sum of their squares.",
  approaches: [
    { name: "Bit counting greedy", intuition: "Count how many values have each bit set; greedily build the k chosen values bit by bit.", time: "O(k * bits + n * bits)", space: "O(bits)" },
    { name: "Try combinations", intuition: "Try all combinations of k values and take the best sum of squares.", time: "exponential", space: "O(k)" },
  ],
  examples: [
    { label: 'Five values, k of two', input: '{"nums":[4,10,7,2,9],"k":2}' },
    { label: 'Repeated values, k of four', input: '{"nums":[3,3,8,1,8,2],"k":4}' },
    { label: "Single value", input: "{\"nums\":[7],\"k\":1}" },
    { label: "Equal values", input: "{\"nums\":[4,4,4,4,4,4],\"k\":3}" },
    { label: "Largest values, k = length", input: "{\"nums\":[255,255,255,255,255,255],\"k\":6}" },
    { label: "Long run: 6 values", input: "{\"nums\":[91,12,107,231,35,189],\"k\":4}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.nums.length} valueAt={index => run.nums[index]} active={-1} />
    <output aria-label="Bit counts">{`Bits still available (bit 0 first): ${step.counts.join(', ')}`}</output>
    <output aria-label="Total">{`Sum of squares so far: ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function MaximizeSumOfSquares() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>The operation only moves set bits between two positions: for each bit, the number of values with that bit set never changes.</p>
    <p>So the goal is to pack the bit counts into k numbers as large as possible. Each number takes every bit that still has copies left, which keeps the squares large.</p>
  </>} />
}
