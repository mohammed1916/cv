import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import PartsView from './PartsView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2178',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'A positive integer total, e.g. 28',
  url: 'https://leetcode.com/problems/maximum-split-of-positive-even-integers/',
  complexity: 'O(sqrt(total)) time for the parts taken and O(sqrt(total)) space for the result. The visualization caps the total at 400.',
  question: "Split a positive integer into the largest number of distinct positive even integers.",
  approaches: [
    { name: "Greedy 2, 4, 6, ...", intuition: "Take the smallest even numbers in order while the rest still allows the next part; add any leftover to the last part.", time: "O(sqrt n)", space: "O(sqrt n)" },
  ],
  examples: [
    { label: 'Even total', input: '28' },
    { label: 'Small even', input: '12' },
    { label: 'Odd total', input: '7' },
    { label: 'Smallest total, one part', input: '2' },
    { label: 'Exactly one part', input: '4' },
    { label: 'Long run: many even parts', input: '390' },
    { label: 'Largest total', input: '400' },
  ],
}

const renderVisual = ({ run, step }) => <PartsView run={run} step={step} />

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

export default function Problem2178Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Smallest unused even values are taken while they fit; any leftover amount is added to the largest term so the terms stay distinct.</p>}
    />
  )
}
