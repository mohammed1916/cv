import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import DigitStripView from './DigitStripView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3931',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'A string of 2 to 100 decimal digits',
  url: 'https://leetcode.com/problems/check-adjacent-digit-differences/',
  complexity: 'O(n) time and O(n) space for n digits. The visualization accepts the full 100-digit range.',
  question: "Compare each neighbouring pair of digits by numeric value, and decide based on the first pair that differs by more than two.",
  approaches: [
    { name: "Pairwise scan with early decision", intuition: "Walk adjacent digit pairs and stop at the first pair whose difference exceeds two.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Gap too large', input: '3142' },
    { label: 'All close', input: '5753' },
    { label: 'Two digits', input: '10' },
    { label: 'Equal digits', input: '5555' },
    { label: 'Largest allowed length', input: '9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999' },
    { label: 'Long run: 100 digits', input: '0816443712953336368013465353788039460843572423764655570046056520552669326217349097687572472517042758' },
  ],
}

const renderTrace = ({ run, step }) => <DigitStripView run={run} step={step} />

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

export default function Problem3931Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderTrace}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
