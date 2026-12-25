import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import CostGridView from './CostGridView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Cost zero is payable with no coins.' },
    { id: 'reach', label: 'Payable', description: 'This cost can be paid.' },
    { id: 'gap', label: 'Gap', description: 'This cost cannot be paid.' },
    { id: 'done', label: 'Result', description: 'Report the largest gap.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with coins, a pair of distinct primes, e.g. {"coins":[5,7]}',
  url: 'https://leetcode.com/problems/most-expensive-item-that-can-not-be-bought/',
  complexity: 'O(a * b) time and O(a * b) space for the marking table. The visualization caps each prime at 17, so the grid has at most 289 costs.',
  question: "Find the largest value that cannot be formed from non-negative combinations of two prime numbers.",
  approaches: [
    { name: "Reachability table up to the product", intuition: "Mark every value reachable from the two primes up to their product, then report the largest unreachable value.", time: "O(a\u00b7b)", space: "O(a\u00b7b)" },
    { name: "Closed form", intuition: "For coprime values the answer is a\u00b7b - a - b.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Five and seven', input: '{"coins":[5,7]}' },
    { label: 'Three and eleven', input: '{"coins":[3,11]}' },
    { label: "Smallest primes", input: '{"coins":[2,3]}' },
    { label: "Largest primes", input: '{"coins":[13,17]}' },
    { label: "Smallest and largest", input: '{"coins":[2,17]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <CostGridView run={run} step={step} />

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

export default function MostExpensiveItemThatCannotBeBought() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    renderVisual={renderStep} edgeCases={edgeCases}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Distinct primes share no factor, so past the largest gap every cost is payable; the answer is a times b minus a minus b.</p>
    </>} />
}
