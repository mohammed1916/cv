import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3945,
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty score.' },
    { id: 'count', label: 'Count digit', description: 'Split off the last digit and count it.' },
    { id: 'done', label: 'Return', description: 'Add each digit times its count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"n": n}',
  url: 'https://leetcode.com/problems/digit-frequency-score/',
  complexity: 'O(log n) time and O(1) extra space, since a number has at most ten distinct digits.',
  question: "Given a number, add each digit multiplied by how many times that digit appears.",
  approaches: [
    { name: "Count digits, then weight", intuition: "Tally digit frequencies and sum digit times count.", time: "O(log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":122}' },
    { label: 'Example 2', input: '{"n":101}' },
    { label: 'Smallest n', input: '{"n":1}' },
    { label: 'Two', input: '{"n":2}' },
    { label: 'Largest allowed n', input: '{"n":1000000000}' },
    { label: 'Long run: nine digits', input: '{"n":987654321}' },
  ],
}

const renderTrace = ({ step }) => <>
    <output aria-label="Digit counts">{`Counts: ${step.counts.map(([d, f]) => `${d} x${f}`).join(', ') || 'none yet'}`}</output>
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

export default function DigitFrequencyScore() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} template={template} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>Each digit d that appears f times adds d times f to the score.</p>
    <p>Repeating the copies of a digit one at a time gives the same total, which is why the score equals the digit sum.</p>
  </>} />
}
