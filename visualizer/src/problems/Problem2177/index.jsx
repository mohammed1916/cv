import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import TripleView from './TripleView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2177',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'A non-negative integer, e.g. 33',
  url: 'https://leetcode.com/problems/find-three-consecutive-integers-that-sum-to-a-given-number/',
  complexity: 'O(1) time and O(1) space. The visualization accepts totals up to 1,000,000.',
  question: "Find three consecutive integers that add up to a given number, or return an empty list if none exist.",
  approaches: [
    { name: "Middle value is the sum divided by three", intuition: "Three consecutive integers sum to three times the middle one, so the number must be divisible by three and the middle is num / 3.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Multiple of 3', input: '33' },
    { label: 'Not a multiple', input: '4' },
    { label: 'Around zero', input: '0' },
    { label: 'Smallest positive', input: '1' },
    { label: 'Smallest multiple of three', input: '3' },
    { label: 'Largest multiple of three', input: '999999' },
    { label: 'Largest allowed, not a multiple', input: '1000000' },
  ],
}

const renderVisual = ({ run, step }) => <TripleView run={run} step={step} />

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

export default function Problem2177Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Three consecutive integers centred on x sum to 3x, so a solution exists only when the target divides evenly by three.</p>}
    />
  )
}
