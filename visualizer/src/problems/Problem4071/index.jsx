import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import SuffixReversalView from './SuffixReversalView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '4071',
  phases: [
    { id: 'suffix', label: 'Tail costs', description: 'Precompute the dial cost inside each tail.' },
    { id: 'candidate', label: 'Reverse from k', description: 'Price reversing the suffix that starts at k.' },
    { id: 'keep', label: 'No reversal', description: 'Compare with dialing the string unchanged.' },
    { id: 'done', label: 'Result', description: 'Report the cheapest choice.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Decimal digits (1 to 30), e.g. 2581 or "90210"',
  url: 'https://leetcode.com/problems/minimum-rotations-to-dial-a-number-ii/',
  complexity: 'O(n) time and O(n) space for n digits. The visualization caps the string at 30 digits; the official limit is 100000.',
  question: "Find the fewest dial rotations needed when one tail of the digit string may be reversed before dialing.",
  approaches: [
    { name: "Suffix pricing sweep", intuition: "Price every tail reversal in one sweep, since only its link into the prefix changes the cost.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Reverse the tail', input: '91' },
    { label: 'Mixed digits', input: '3072' },
    { label: "Single digit", input: "7" },
    { label: "Equal digits", input: "5555" },
    { label: "Largest input length", input: "011752422853277179405483145879" },
    { label: "Zeros inside", input: "100000000" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <SuffixReversalView run={run} step={step} />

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

export default function MinimumRotationsDialIIVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Best total: ${run.result}.` : ''}
        </p>
      )}
    />
  )
}
