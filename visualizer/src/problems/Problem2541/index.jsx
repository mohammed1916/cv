import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Differences', description: 'Subtract nums2 from nums1 at every index.' },
    { id: 'diff', label: 'Steps', description: 'Turn each difference into a count of k-sized steps.' },
    { id: 'check', label: 'Balance', description: 'Test divisibility and that increases cancel decreases.' },
    { id: 'done', label: 'Complete', description: 'Report the number of increase steps.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums1, nums2 (equal length) and k',
  url: 'https://leetcode.com/problems/minimum-operations-to-make-array-equal-ii/',
  complexity: 'O(n) time and O(n) space. The visualization caps the arrays at ten entries.',
  question: "Add or subtract k in pairs to make two arrays equal, minimising the number of operations.",
  approaches: [
    { name: "Balance the differences", intuition: "Check that each difference is a multiple of k and that the positive and negative parts balance.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five pairs, k three', input: '{"nums1":[7,1,3,8,2],"nums2":[4,6,2,9,5],"k":3}' },
    { label: 'Repeated values in one list', input: '{"nums1":[12,12,12],"nums2":[1,30,2],"k":1}' },
    { label: 'Single pair', input: '{"nums1":[1],"nums2":[30],"k":1}' },
    { label: 'Equal values', input: '{"nums1":[2,2],"nums2":[2,2],"k":2}' },
    { label: 'Alternating extremes, five picks', input: '{"nums1":[30,1,30,1,30,1,30,1,30,1],"nums2":[1,30,1,30,1,30,1,30,1,30],"k":5}' },
    { label: 'Long run: ten pairs, five picks', input: '{"nums1":[5,29,3,30,15,26,20,16,4,8],"nums2":[2,18,10,4,25,5,2,25,6,12],"k":5}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Differences nums1 minus nums2" length={run.diffs.length} valueAt={index => run.diffs[index]} active={step.index} />
    <output aria-label="Totals">{`Net steps: ${step.total}, increase steps: ${step.moves}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumOperationsEqualII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Each operation moves k units from one entry to another, so every difference must be a multiple of k.</p>
    <p>The increases and decreases must cancel. Each unit of increase is paired with one unit of decrease, so the count of increases is the answer.</p>
  </>} />
}
