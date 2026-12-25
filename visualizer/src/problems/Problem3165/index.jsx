import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a running total of zero.' },
    { id: 'query', label: 'Update', description: 'Set the queried position to its new value.' },
    { id: 'element', label: 'Scan', description: 'Track the best sum that takes or skips each value.' },
    { id: 'record', label: 'Record', description: 'Add the best sum of this array to the total.' },
    { id: 'done', label: 'Complete', description: 'Report the total modulo 1000000007.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and queries of [position, value] (JSON)',
  url: 'https://leetcode.com/problems/maximum-sum-of-subsequence-with-non-adjacent-elements/',
  complexity: 'O(n * q) time for the scans in this trace, with the total kept modulo 1000000007. The visualization caps nums at 8 values and queries at 5.',
  question: "For each update, find the largest sum of values chosen so that no two chosen values are adjacent, modulo 1000000007.",
  approaches: [
    { name: "Two running values per prefix", intuition: "One running value keeps the best sum with the last value skipped, and another keeps the best with it taken.", time: "O(n * q)", space: "O(1)" },
  ],
  examples: [
    { label: 'Four numbers, two updates', input: '{"nums":[-5,9,2,0],"queries":[[0,7],[3,-11]]}' },
    { label: 'Three numbers, three updates', input: '{"nums":[12,-12,3],"queries":[[2,-1],[0,-8],[1,4]]}' },
    { label: "Single number", input: "{\"nums\":[5],\"queries\":[[0,-3]]}" },
    { label: "All zeros, one update", input: "{\"nums\":[0,0,0],\"queries\":[[1,20]]}" },
    { label: "Long run: eight numbers, five queries", input: "{\"nums\":[-20,15,0,7,-9,20,3,-4],\"queries\":[[0,20],[3,-20],[7,0],[5,11],[2,-1]]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Array after the query" length={step.values.length} valueAt={i => step.values[i]} active={step.index}
      roleAt={i => (i === step.index && step.phase === 'query' ? 'updated' : '')} />
    <output aria-label="Scan state">{step.phase === 'element'
      ? `Skipped ${step.skipped}, taken ${step.taken === null ? 'none' : step.taken}, total ${step.total}`
      : `Total ${step.total} of ${run.input.queries.length} queries`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumSumNonAdjacent() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Two running values describe each prefix: the best sum where the last value is skipped, and the best sum where it is taken.</p>
    <p>Taking a value is only allowed right after a skipped one, so no two chosen values are adjacent. The empty choice is allowed, which is why the answer is never negative.</p>
  </>} />
}
