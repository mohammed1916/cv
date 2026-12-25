import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No subarray has been counted yet.' },
    { id: 'extend', label: 'Extend groups', description: 'Combine the new value with the AND groups ending at the previous index.' },
    { id: 'count', label: 'Count matches', description: 'Subarrays ending here whose AND equals k are added to the total.' },
    { id: 'done', label: 'Complete', description: 'Report the total count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (1 to 20 values, 0 to 63) and k (0 to 63), e.g. {"nums":[1,1,2],"k":1}',
  url: 'https://leetcode.com/problems/number-of-subarrays-with-and-value-of-k/',
  complexity: 'O(n * log V) time and O(log V) space for the AND groups. The visualization caps the input at 20 values.',
  question: "Count subarrays whose bitwise AND equals k, summed over all subarrays.",
  approaches: [
    { name: "Group subarrays by AND value", intuition: "Subarrays ending at one index have few distinct AND values, so each group keeps how many subarrays produce it.", time: "O(n * log V)", space: "O(log V)" },
  ],
  examples: [
    { label: 'Four values, k three', input: '{"nums":[7,3,12,5],"k":3}' },
    { label: 'Three values, k eight', input: '{"nums":[9,18,4],"k":8}' },
    { label: 'One zero', input: '{"nums":[0],"k":0}' },
    { label: 'Equal values with k zero', input: '{"nums":[5,5,5,5],"k":0}' },
    { label: 'Largest values', input: '{"nums":[63,63],"k":63}' },
    { label: 'Long run: 20 values', input: '{"nums":[13,5,20,15,30,11,61,11,39,54,51,11,14,2,17,26,55,6,31,1],"k":17}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index} />
    <table aria-label="AND groups ending here">
      <thead><tr><th>AND value</th><th>Subarrays</th></tr></thead>
      <tbody>{step.groups.map(([value, count]) => <tr key={value}><td>{value}</td><td>{count}</td></tr>)}</tbody>
    </table>
    <output aria-label="Total">{`Total so far: ${step.total} (target AND ${run.input.k})`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SubarraysWithAndK() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Subarrays ending at one index have AND values that only lose bits as they widen, so there are few distinct values.</p>
    <p>Each group keeps how many subarrays produce its value, and the count for k is added at every index.</p>
  </>} />
}
