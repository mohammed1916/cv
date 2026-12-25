import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import FrequencyCountTable from '../../components/shared/FrequencyCountTable'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Total', description: 'Add up every element of nums.' },
    { id: 'candidate', label: 'Candidates', description: 'Test each value as the outlier.' },
    { id: 'done', label: 'Complete', description: 'Report the largest possible outlier.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array nums with one outlier (JSON object)',
  url: 'https://leetcode.com/problems/identify-the-largest-outlier-in-an-array/',
  complexity: 'O(n log n) time for the sorted candidates, O(n) space for the counts. The visualization caps input at 30 values.',
  question: "Find the largest outlier value: an element that is neither a sum of two others nor one of the numbers used in the sum.",
  approaches: [
    { name: "Sort and count", intuition: "Count the values, then test each candidate outlier against the sums of the others.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Outlier 10', input: '{"nums":[2,3,5,10]}' },
    { label: 'Negative values', input: '{"nums":[-2,-1,-3,-6,4]}' },
    { label: 'Three values, repeated sum', input: '{"nums":[2,2,5]}' },
    { label: 'Equal values', input: '{"nums":[3,3,3]}' },
    { label: 'Extreme values', input: '{"nums":[-1000,1000,-1000]}' },
    { label: 'Long run: 30 values', input: '{"nums":[-14,2,4,-18,12,1,13,7,-20,19,8,-3,-20,-7,4,-17,10,-16,-14,-7,-1,2,4,-8,8,-1,1,17,-4,2]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { nums } = run.input
    return <>
      <IndexedSequence label="Values" length={nums.length} valueAt={i => nums[i]} active={-1} roleAt={i => (nums[i] === step.key ? 'candidate' : '')} />
      <FrequencyCountTable title="Value counts" entries={step.counts} active={step.key} />
      <output aria-label="Outlier check">{`Total ${step.total}. ${step.key === null ? `Best so far: ${step.best ?? 'none'}` : step.message}`}</output>
    </>
  }


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LargestOutlier() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>If x is the outlier, the other values are the special numbers plus one sum value, and they sum to exactly twice that sum value.</p>
    <p>So each candidate needs only an even remainder and a matching value present among the rest.</p>
  </>} />
}
