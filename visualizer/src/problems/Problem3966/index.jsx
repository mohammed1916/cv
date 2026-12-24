import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3966,
  phases: [
    { id: 'start', label: 'Range', description: 'Count up to r, then subtract the count up to l - 1.' },
    { id: 'bound', label: 'Bound', description: 'Walk the digits of a bound, remembering the previous digit and whether the walk is still tight.' },
    { id: 'done', label: 'Return', description: 'The difference is the count inside the range.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"l": l, "r": r, "k": k}',
  url: 'https://leetcode.doocs.org/en/lc/3966/',
  complexity: 'O(d * 10 * 10 * 2) time per bound for d digits, with memoization. The visualization caps r at 5000.',
  question: "Count the integers in a range that satisfy a digit rule involving the previous digit.",
  approaches: [
    { name: "Digit DP with memoization", intuition: "Count numbers up to each bound with states for position, previous digit, and tightness, then subtract to get the range.", time: "O(d x 10 x 10 x 2) per bound", space: "O(d x 10 x 2)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"l":10,"r":15,"k":1}' },
    { label: 'Example 2', input: '{"l":201,"r":204,"k":2}' },
    { label: "Single number", input: '{"l":10,"r":10,"k":0}' },
    { label: "Equal endpoints at the top", input: '{"l":5000,"r":5000,"k":9}' },
    { label: "Widest allowed range", input: '{"l":10,"r":5000,"k":0}' },
    { label: "Long run: 3601 numbers", input: '{"l":1200,"r":4800,"k":5}' },
  ],
}

const renderTrace = ({ step }) => <>
    <output aria-label="Digit walk">{`Bound: ${step.bound ?? '-'}, memo states: ${step.states}, count: ${step.count ?? '-'}`}</output>
    <output aria-label="Step message">{step.message}</output>
  </>

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function CountGoodIntegers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>Counting the good numbers up to a bound is a digit walk: the only thing the future depends on is the previous digit, the tight flag, and whether a digit has started.</p>
    <p>Subtracting the count up to l - 1 from the count up to r leaves the good numbers in the range.</p>
  </>} />
}
