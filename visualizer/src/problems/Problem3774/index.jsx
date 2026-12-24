import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'sort', label: 'Sort', description: 'Sort a copy of the numbers.' },
    { id: 'small', label: 'Smallest k', description: 'Sum the k smallest values.' },
    { id: 'large', label: 'Largest k', description: 'Sum the k largest values.' },
    { id: 'done', label: 'Complete', description: 'Report the absolute difference.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers (JSON object with nums and k)',
  url: 'https://leetcode.com/problems/absolute-difference-between-maximum-and-minimum-k-elements/',
  complexity: 'O(n log n) time for sorting. The visualization caps n at 20.',
  question: "Find the absolute difference between the sum of the k largest values and the sum of the k smallest values.",
  approaches: [
    { name: "Sort and compare sums", intuition: "Sort the values and compare the sums of the two ends.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five values, k two', input: '{"nums":[15,2,8,30,5],"k":2}' },
    { label: 'Single', input: '{"nums":[100],"k":1}' },
    { label: "Single value", input: "{\"nums\":[50],\"k\":1}" },
    { label: "Equal values", input: "{\"nums\":[7,7,7,7],\"k\":2}" },
    { label: "Largest values, alternating", input: "{\"nums\":[100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1],\"k\":10}" },
    { label: "Long run: 20 values", input: "{\"nums\":[88,41,100,39,33,18,96,79,36,85,32,81,93,20,96,19,49,97,84,52],\"k\":7}" },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const n = run.sorted.length
    const k = run.input.k
    const roleAt = i => {
      if (step.phase === 'small' && i < k) return 'smallest'
      if (step.phase === 'large' && i >= n - k) return 'largest'
      if (step.phase === 'done' && (i < k || i >= n - k)) return 'counted'
      return ''
    }
    return <IndexedSequence label="Sorted values" length={n} valueAt={i => run.sorted[i]} active={-1} roleAt={roleAt} />
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function AbsoluteDifferenceMaxMinKElements() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>After sorting, the k smallest values are at the front and the k largest are at the back.</p>
  </>} />
}
