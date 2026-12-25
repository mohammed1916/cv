import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import CarsView from './CarsView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2167',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Car string of 0 and 1, e.g. 1011001',
  url: 'https://leetcode.com/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/',
  complexity: 'O(n) time and O(n) space for the two cost tables. The visualization caps the string at 16 cars.',
  question: "Find the minimum time to remove every car carrying illegal goods from a train, where removing from either end or a middle position has different costs.",
  approaches: [
    { name: "Prefix and suffix dynamic programming", intuition: "Illegal cars leave by a left prefix (1 each), a right suffix (1 each), or one at a time (2 each); try each split between the two.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed', input: '1011001' },
    { label: 'Trailing clean cars', input: '0100' },
    { label: 'All clean', input: '0000' },
    { label: 'Single clean car', input: '0' },
    { label: 'Single illegal car', input: '1' },
    { label: 'Longest, all illegal', input: '1111111111111111' },
    { label: 'Long run: 16 cars', input: '0101110101110011' },
  ],
}

const renderVisual = ({ run, step }) => <CarsView run={run} step={step} />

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

export default function Problem2167Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Each prefix chooses between removing its illegal cars one at a time or removing the whole prefix; the suffix is handled the same way.</p>}
    />
  )
}
