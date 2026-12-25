import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Bounds', description: 'Sort the range starts and set the score bounds.' },
    { id: 'probe', label: 'Place numbers', description: 'Place each number as early as the candidate gap allows inside its range.' },
    { id: 'done', label: 'Answer', description: 'Report the largest score that every range can keep.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with start (2 to 8 integers, 0 to 30) and d (0 to 10) (JSON)',
  url: 'https://leetcode.com/problems/maximize-score-of-numbers-in-ranges/',
  complexity: 'O(n log(range)) time for n ranges. The visualization caps the input at 8 ranges.',
  question: "Choose one value from each range so that the smallest gap between chosen values is as large as possible.",
  approaches: [
    { name: "Binary search on the gap", intuition: "Binary search the gap; for each candidate, pick values greedily from left to right inside each range.", time: "O(n log(range))", space: "O(n)" },
  ],
  examples: [
    { label: 'Five starts, spread five', input: '{"start":[12,4,9,20,1],"d":5}' },
    { label: 'Widest pair, zero step', input: '{"start":[0,30],"d":0}' },
    { label: 'Two starts, zero spread', input: '{"start":[0,0],"d":0}' },
    { label: 'Equal starts tie', input: '{"start":[4,4,4],"d":1}' },
    { label: 'Largest range and gap', input: '{"start":[0,30],"d":10}' },
    { label: 'Long run: eight generated starts', input: '{"start":[21,11,24,6,17,14,28,16],"d":4}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <AnswerRangeBar title="Score search" min={run.domain[0]} max={run.domain[1]} low={step.lo} high={step.hi} probe={step.mid} verdict={step.verdict} />
    <IndexedSequence label="Placed numbers (sorted by range start)" length={step.positions.length || run.sorted.length} valueAt={i => (step.positions.length ? step.positions[i] : run.sorted[i])} roleAt={i => `range ${run.sorted[i]}..${run.sorted[i] + run.input.d}`} />
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximizeScoreInRanges() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Each range has the same width d, so placing the numbers in order of their starts keeps the order of the chosen values.</p>
    <p>Placing each number as early as possible leaves the most room for the rest, so one greedy pass decides whether a score is achievable.</p>
  </>} />
}
