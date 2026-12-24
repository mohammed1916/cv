import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ParityCountView from './ParityCountView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3917',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of 1 to 20 integers',
  url: 'https://leetcode.com/problems/count-indices-with-opposite-parity/',
  complexity: 'O(n^2) time and O(n) space for n values. The visualization caps the array at 20 values.',
  question: "For each index, count the later values whose parity differs from its own value.",
  approaches: [
    { name: "Forward scan", intuition: "For each index, scan forward and tally later values of opposite parity.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed values', input: '[4, 7, 2, 9, 6]' },
    { label: 'Short run', input: '[5, 2, 8]' },
    { label: 'Single value', input: '[6]' },
    { label: 'Equal values in two pairs', input: '[3,8,3,8]' },
    { label: 'Smallest and largest values', input: '[1,100,100,1]' },
    { label: 'Long run: 20 items', input: '[75,20,79,86,81,68,23,48,94,56,80,2,98,51,97,52,89,81,72,26]' },
  ],
}

const renderTrace = ({ run, step }) => <ParityCountView run={run} step={step} />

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

export default function Problem3917Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderTrace}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
