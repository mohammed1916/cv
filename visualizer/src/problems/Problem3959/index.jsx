import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import DigitSquareView from './DigitSquareView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3959,
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with both totals at zero.' },
    { id: 'digit', label: 'Digits', description: 'Add each digit to the squares and the digit sum.' },
    { id: 'done', label: 'Result', description: 'Compare the difference with fifty.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Positive integer n (e.g. 9999)',
  url: 'https://leetcode.com/problems/check-good-integer/',
  complexity: 'O(d) time and O(1) space for d decimal digits.',
  question: "Decide whether the sum of squared digits minus the plain digit sum reaches fifty.",
  approaches: [
    { name: "Digit scan", intuition: "Loop over the digits, accumulate squares and the sum, and compare the difference with fifty.", time: "O(d)", space: "O(1)" },
  ],
  examples: [
    { label: 'Large digits', input: '9999' },
    { label: 'Small digits', input: '123' },
    { label: 'Single digit', input: '1' },
    { label: 'Repeated digits', input: '1111' },
    { label: 'Largest allowed n', input: '1000000000' },
    { label: 'Long run: nine digits', input: '697772173' },
  ],
}

const renderTrace = ({ run, step }) => <DigitSquareView run={run} step={step} />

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

export default function CheckGoodInteger() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} template={template} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ run, step }) => (
    <p>{step.message} {run ? `Result: ${run.result ? 'good' : 'not good'}.` : ''}</p>
  )} />
}
