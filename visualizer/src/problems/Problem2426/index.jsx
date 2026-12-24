import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Differences', description: 'Compute d[i] = nums1[i] - nums2[i].' },
    { id: 'pairs', label: 'Count pairs', description: 'Count the earlier differences that are small enough for this j.' },
    { id: 'done', label: 'Complete', description: 'Report the total number of pairs.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: nums1, nums2 (same length) and diff',
  url: 'https://leetcode.com/problems/number-of-pairs-satisfying-inequality/',
  complexity: 'O(n^2) time for this scan. A Fenwick tree over sorted differences gives O(n log n). The visualization caps input at 14 entries.',
  question: "Count the pairs of indices where the difference of two values is at most the difference of the indices.",
  approaches: [
    { name: "Scan all pairs", intuition: "For each pair, test the inequality with the differences of the values and indices.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Spread', input: '{"nums1":[4,1,6],"nums2":[2,2,5],"diff":1}' },
    { label: 'Zero diff', input: '{"nums1":[0,3,3],"nums2":[1,4,2],"diff":0}' },
    { label: 'Two entries', input: '{"nums1":[9,0],"nums2":[0,9],"diff":9}' },
    { label: 'Equal values', input: '{"nums1":[3,3,3],"nums2":[3,3,3],"diff":0}' },
    { label: 'Largest values', input: '{"nums1":[9,0,9,0,9,0,9,0,9,0,9,0,9,0],"nums2":[0,9,0,9,0,9,0,9,0,9,0,9,0,9],"diff":9}' },
    { label: 'Long run: 14 entries', input: '{"nums1":[1,5,5,1,0,2,3,0,5,3,1,6,4,0],"nums2":[8,9,6,3,7,6,0,1,5,2,2,1,3,9],"diff":8}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Differences d[i]" length={step.d.length} valueAt={i => step.d[i]} active={step.j ?? -1}
      roleAt={i => (step.j !== null && i < step.j ? 'compared' : '')} />
    <output aria-label="Pairs counted">{`Pairs so far: ${step.total} of ${run.result} total`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PairsSatisfyingInequality() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The inequality nums1[i] - nums2[i] &lt;= nums1[j] - nums2[j] + diff, for i &lt; j, is a comparison between the difference array values, so each j only needs a count of earlier values.</p>
  </>} />
}
