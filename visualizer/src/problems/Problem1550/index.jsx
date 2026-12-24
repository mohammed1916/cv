import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { EDGE_EXAMPLES, EDGE_LABELS } from './learningSteps'

const definition = {
  number: '1550',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of integers (JSON)',
  url: 'https://leetcode.com/problems/three-consecutive-odds/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "Decide whether an array contains three odd values in a row.",
  approaches: [
    { name: "Scan run length", intuition: "Count consecutive odd values and stop at three.", time: "O(n)", space: "O(1)" },
  ],
  examples: Object.entries(EDGE_EXAMPLES).map(([key, values]) => ({ label: EDGE_LABELS[key], input: JSON.stringify(values) })),
}

const renderVisual = ({ run, step }) => {
    const arr = run.input
    const { index, odd, run: length } = step.snapshot
    const l = length > 0 ? index - length + 1 : -1
    const r = index
    const roleAt = i => {
      if (length <= 0 || i < l || i > r) return ''
      if (i === l && i === r) return 'l and r'
      return i === l ? 'l' : i === r ? 'r' : 'in run'
    }
    return <>
      <IndexedSequence label="Values, left to right" length={arr.length} valueAt={i => arr[i]} active={index} roleAt={roleAt} />
      <p>{index < 0 ? 'The window is empty before the first value.' : `The current run is the window from l = ${Math.max(l, 0)} to r = ${r}; its length is ${length} of the 3 needed. ${odd === true ? 'The value is odd.' : 'The value is even, so the run resets.'}`}</p>
    </>
  }

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ThreeConsecutiveOdds() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Key idea:</strong> a single pass tracks how many odd values end at the current position. Any even value resets that count.</p>
    <p>The answer is true as soon as the count reaches three, so the scan can stop early.</p>
  </>} />
}
