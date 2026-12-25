import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import ParityView from './ParityView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2170',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Positive integers as JSON, e.g. [3,1,3,2,4,3]',
  url: 'https://leetcode.com/problems/minimum-operations-to-make-the-array-alternating/',
  complexity: 'O(n) time and O(n) space for the two frequency tables. The visualization caps the array at 12 values from 1 to 9.',
  question: "Find the fewest changes so that the even and odd positions each hold one value and the two values differ.",
  approaches: [
    { name: "Two most frequent values per parity", intuition: "Count the values at even and at odd positions, and pair the most frequent value of one parity with the most frequent value of the other that differs from it.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed parity', input: '[3,1,3,2,4,3]' },
    { label: 'Shared mode', input: '[4,4,4,4]' },
    { label: 'Single value', input: '[1,2,2,2,2]' },
    { label: 'Single value', input: '[5]' },
    { label: 'Both parities peak on one value', input: '[3,3,3,3,4,4]' },
    { label: 'Largest length, one value', input: '[9,9,9,9,9,9,9,9,9,9,9,9]' },
    { label: 'Long run: 12 values', input: '[4,9,6,2,4,4,1,6,9,7,9,2]' },
  ],
}

const renderVisual = ({ run, step }) => <ParityView run={run} step={step} />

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

export default function Problem2170Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} The most frequent value of each parity group is the best candidate, so only the top two per side need comparing.</p>}
    />
  )
}
