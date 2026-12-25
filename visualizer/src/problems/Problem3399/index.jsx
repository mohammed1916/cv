import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Bounds', description: 'Set the search bounds for the longest run.' },
    { id: 'probe', label: 'Count flips', description: 'Find the fewest flips that keep every run within the candidate length.' },
    { id: 'done', label: 'Answer', description: 'Report the smallest possible longest run.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (a binary string of 1 to 10 characters) and numOps (JSON)',
  url: 'https://leetcode.com/problems/smallest-substring-with-identical-characters-ii/',
  complexity: "O(n * L) time for each candidate length L, with binary search over L. This dynamic program is exact but not fast enough for the full 10^5 limit; the visualization caps the input at 10 characters.",
  question: "Find the shortest substring whose adjacent characters are all identical after the allowed number of flips, for long strings.",
  approaches: [
    { name: "Binary search with dynamic programming", intuition: "Binary search the length; for each length, check with a dynamic program over the flips.", time: "O(n * L)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: seven bits, three ops', input: '{"s":"0110100","numOps":3}' },
    { label: 'Five digits, three ops', input: '{"s":"01101","numOps":3}' },
    { label: 'Single digit, no operations', input: '{"s":"1","numOps":0}' },
    { label: 'Equal digits', input: '{"s":"0000","numOps":2}' },
    { label: 'Full length of operations', input: '{"s":"1111111111","numOps":10}' },
    { label: 'Long run: 10 digits', input: '{"s":"1111100100","numOps":5}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <AnswerRangeBar title="Run length search" min={run.domain[0]} max={run.domain[1]} low={step.lo} high={step.hi} probe={step.mid} verdict={step.verdict} />
    <output aria-label="Flips needed at this length">{step.cost === null ? 'Not yet counted' : `Flips needed for runs of at most ${step.mid ?? step.lo}: ${step.cost} (allowed ${run.input.numOps})`}</output>
  </>


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SmallestIdenticalSubstringTwo() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each character is either kept or flipped. A dynamic program tracks the cheapest way to end at each character with each final run length, so no run exceeds the candidate.</p>
    <p>The cheapest count is exact for each candidate, and a longer allowed run never needs more flips, so binary search applies.</p>
  </>} />
}
