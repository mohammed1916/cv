import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import SplitView from './SplitView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the best score to zero.' },
    { id: 'choice', label: 'Choice', description: 'Pick what to remove, or nothing.' },
    { id: 'split', label: 'Split', description: 'Compare the two gcd values at one split.' },
    { id: 'add', label: 'Count', description: 'The two gcd values match.' },
    { id: 'record', label: 'Record', description: 'Keep the better choice.' },
    { id: 'done', label: 'Result', description: 'Return the best score.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Array of values (e.g. [2,4,8,3,6])',
  url: 'https://leetcode.com/problems/maximum-valid-split-positions-i/',
  complexity: 'O(n^3) time in this direct form: n + 1 choices, n splits, and a gcd over each side. The visualization caps the array at 12 values; the official limit is 1000.',
  question: "Remove at most one element, then count the splits whose two sides share the same gcd; maximise that count.",
  approaches: [
    { name: "Brute force removal and split count", intuition: "Try each removal, and for each remaining array count the splits whose two sides share the same gcd.", time: "O(n^3)", space: "O(n)" },
  ],
  examples: [
    { label: 'Removal helps', input: '[2,4,8,3,6]' },
    { label: 'Shared factor', input: '[12,6,9,3,15,6]' },
    { label: "Two values", input: "[7,1]" },
    { label: "Equal values", input: "[6,6,6]" },
    { label: "Largest values", input: "[1000,1,1000,1000,999,1]" },
    { label: "Long run: 12 values", input: "[91,106,458,652,702,399,928,964,827,73,326,174]" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <SplitView run={run} step={step} />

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

export default function MaximumValidSplitPositionsI() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
