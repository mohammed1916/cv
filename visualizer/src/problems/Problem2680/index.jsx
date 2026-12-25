import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'tables', label: 'Prefix and suffix', description: 'Precompute the OR of everything left and right of each index.' },
    { id: 'try', label: 'Try index', description: 'Double this element k times and combine with the other ORs.' },
    { id: 'record', label: 'New best', description: 'This candidate is the largest so far.' },
    { id: 'done', label: 'Complete', description: 'Report the maximum OR.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (1 to 12 values, 1 to 100) and k (0 to 6), e.g. {"nums":[12,9],"k":1}',
  url: 'https://leetcode.com/problems/maximum-or/',
  complexity: 'O(n) time and O(n) space for the prefix and suffix tables. The visualization caps the input at 12 values.',
  question: "Given an array, return the maximum bitwise OR achievable after doubling one element at most k times.",
  approaches: [
    { name: "Prefix and suffix ORs", intuition: "For each element, OR everything to its left, the element doubled, and everything to its right.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five values, k four', input: '{"nums":[8,30,14,21,5],"k":4}' },
    { label: 'Equal values, k zero', input: '{"nums":[50,50,50],"k":0}' },
    { label: 'Zero operations', input: '{"nums":[5,9],"k":0}' },
    { label: 'Equal values tie', input: '{"nums":[7,7,7],"k":2}' },
    { label: 'Largest values, k = 6', input: '{"nums":[100,99,98,97,96,95,94,93,92,91,90,89],"k":6}' },
    { label: 'Long run: 12 values, k = 4', input: '{"nums":[62,30,31,75,62,8,52,21,78,46,70,6],"k":4}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label={`Values, doubled ${run.input.k} times at the active index`} length={run.input.nums.length}
      valueAt={i => run.input.nums[i]} active={step.index} roleAt={i => (i === step.index ? 'doubled' : '')} />
    <output aria-label="Best OR">{`Candidate: ${step.candidate ?? '-'}, best so far: ${step.best}`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MaximumOr() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>The k doublings are most useful on a single element, since shifting one value spreads its bits into new positions.</p>
    <p>For each element, the OR of everything else is the prefix OR combined with the suffix OR, so each candidate takes constant time.</p>
  </>} />
}
