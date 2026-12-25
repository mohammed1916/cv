import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import WeightRunView from './WeightRunView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No substring has been counted yet.' },
    { id: 'average', label: 'Average q', description: 'Fix the average weight to test.' },
    { id: 'count', label: 'Count', description: 'Match this running value against earlier ones.' },
    { id: 'done', label: 'Result', description: 'Report the number of divisible substrings.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a lowercase word, e.g. {"word":"kitchen"}',
  url: 'https://leetcode.com/problems/number-of-divisible-substrings/',
  complexity: 'O(9 n) time and O(n) space: each of the nine averages is one pass with a hash map of running values. The visualization caps the word at 30 letters.',
  question: "Count substrings whose weighted letter sum is divisible by each allowed divisor, using letter groups as weights.",
  approaches: [
    { name: "Prefix sums per divisor", intuition: "For each divisor, keep running weights and count earlier equal running values with a hash map.", time: "O(9n)", space: "O(n)" },
    { name: "Enumerate substrings", intuition: "Check each substring's weighted sum directly.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed letters', input: '{"word":"kitchen"}' },
    { label: 'Repeated letter', input: '{"word":"aaaa"}' },
    { label: 'Single letter', input: '{"word":"a"}' },
    { label: 'Repeated pattern', input: '{"word":"abcabc"}' },
    { label: 'Upper length', input: '{"word":"abcdefghijklmnopqrstuvwxyzabcd"}' },
    { label: 'Long run: 30 letters', input: '{"word":"qoywdbtntvhnjcrqfhcxlnhhsnheut"}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <WeightRunView run={run} step={step} />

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

export default function NumberOfDivisibleSubstrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    renderVisual={renderStep} edgeCases={edgeCases}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Subtracting the average from each weight turns the test into a zero-sum check, which a running total with a hash map answers in one pass.</p>
    </>} />
}
