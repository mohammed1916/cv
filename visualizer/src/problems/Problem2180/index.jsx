import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import NumberGridView from './NumberGridView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2180',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'A positive integer, e.g. 19',
  url: 'https://leetcode.com/problems/count-integers-with-even-digit-sum/',
  complexity: 'O(num log num) time for the digit sums. The visualization caps num at 80.',
  question: "Count the integers from 1 to a given number whose digit sum is even.",
  approaches: [
    { name: "Direct count", intuition: "Walk every integer, add its digits, and count the even sums.", time: "O(num * log num)", space: "O(1)" },
  ],
  examples: [
    { label: 'Two digit range', input: '19' },
    { label: 'Small', input: '9' },
    { label: 'Just past nine', input: '10' },
    { label: 'Smallest input', input: '1' },
    { label: 'Largest allowed value', input: '80' },
    { label: 'Long run: up to 79', input: '79' },
  ],
}

const renderVisual = ({ run, step }) => <NumberGridView run={run} step={step} />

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

export default function Problem2180Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Each block of ten numbers repeats the same parity pattern, so full blocks are counted directly and the final partial block is checked digit by digit.</p>}
    />
  )
}
