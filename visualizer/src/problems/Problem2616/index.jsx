import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Sort', description: 'Sort the numbers and set the search bounds.' },
    { id: 'probe', label: 'Test limit', description: 'Pair neighbours whose gap is within the candidate limit.' },
    { id: 'done', label: 'Answer', description: 'Report the smallest limit that still gives p pairs.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (2 to 10 integers, 0 to 30) and p (JSON)',
  url: 'https://leetcode.com/problems/minimize-the-maximum-difference-of-pairs/',
  complexity: 'O(n log(max value)) time. The visualization caps the input at 10 numbers.',
  question: "Given an array of numbers and a count p, pick p pairs with minimum possible largest difference between the two numbers in each pair.",
  approaches: [
    { name: "Binary search on the difference", intuition: "Guess a maximum difference and greedily count how many non-overlapping adjacent pairs fit under it.", time: "O(n log(max))", space: "O(1)" },
  ],
  examples: [
    { label: 'Eight values, three changes', input: '{"nums":[7,19,4,25,1,13,6,22],"p":3}' },
    { label: 'Equal values, one change', input: '{"nums":[9,9,9],"p":1}' },
    { label: 'Two values, p at half length', input: '{"nums":[3,9],"p":1}' },
    { label: 'Equal values', input: '{"nums":[4,4,4,4],"p":2}' },
    { label: 'Alternating limit values', input: '{"nums":[30,0,30,0,30,0,30,0,30,0],"p":5}' },
    { label: 'Long run: ten values', input: '{"nums":[30,17,26,9,24,4,20,28,7,22],"p":3}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <AnswerRangeBar title="Limit search" min={run.domain[0]} max={run.domain[1]} low={step.lo} high={step.hi} probe={step.mid} verdict={step.verdict} />
    <IndexedSequence label="Sorted numbers" length={run.sorted.length} valueAt={i => run.sorted[i]} roleAt={i => (step.picked || []).includes(i) ? 'paired' : ''} />
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimizeMaxPairDifference() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Once the numbers are sorted, the best pairs are always neighbours, so a pair is only worth checking against adjacent values.</p>
    <p>A larger limit never allows fewer disjoint pairs, so the search can narrow to the smallest limit that gives p pairs.</p>
  </>} />
}
