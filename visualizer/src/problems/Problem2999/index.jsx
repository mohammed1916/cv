import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import DigitPlaces from './DigitPlaces'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Check that every digit of s fits the limit.' },
    { id: 'upper', label: 'Upper bound', description: 'Count valid numbers up to finish.' },
    { id: 'lower', label: 'Lower bound', description: 'Count valid numbers up to start - 1.' },
    { id: 'done', label: 'Complete', description: 'Subtract the two counts.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: start, finish and s (digit strings), limit (1-9)',
  url: 'https://leetcode.com/problems/count-the-number-of-powerful-integers/',
  complexity: 'O(d) time per bound, where d is the number of digits. The visualization caps finish at 100000.',
  question: "Count the powerful integers in a range, where each number ends with a fixed suffix and has digits no larger than a limit.",
  approaches: [
    { name: "Digit walk on the bound", intuition: "Count valid numbers up to each bound by walking its digits and fixing the required suffix.", time: "O(L)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"start":"1","finish":"5000","limit":5,"s":"12"}' },
    { label: 'No match', input: '{"start":"100","finish":"900","limit":2,"s":"10"}' },
    { label: "Single number", input: '{"start":"7","finish":"7","limit":3,"s":"7"}' },
    { label: "Equal bounds, limit one", input: '{"start":"55","finish":"55","limit":1,"s":"5"}' },
    { label: "Largest finish", input: '{"start":"99999","finish":"100000","limit":9,"s":"9"}' },
    { label: "Long run: 1 to 100000", input: '{"start":"1","finish":"100000","limit":9,"s":"1"}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <output aria-label="Bound">{step.bound === null ? 'Checking digits' : `Bound ${step.bound}: ${step.count} valid numbers`}</output>
    {step.bound !== null && <DigitPlaces bound={step.bound} limit={run.input.limit} s={run.input.s} />}
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function PowerfulIntegers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A powerful integer is some prefix followed by s, so each bound reduces to counting prefixes with digits at most the limit.</p>
  </>} />
}
