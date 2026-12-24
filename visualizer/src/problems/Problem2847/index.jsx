import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import DigitPeelView from './DigitPeelView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Positive integer n (e.g. 360)',
  url: 'https://leetcode.com/problems/smallest-number-with-given-digit-product/',
  complexity: 'O(log n) time and O(log n) space: each division removes at least one factor of 2, and the digits are at most about log2(n) long. The visualization caps n at 100000; the official bounds are not verified here. The -1 sentinel is an assumption.',
  question: "Find the smallest positive integer whose digits multiply to a given product.",
  approaches: [
    { name: "Greedy division from nine down to two", intuition: "Divide out the largest digits first and then sort the digits to form the smallest number.", time: "O(log n)", space: "O(log n)" },
    { name: "Search digit combinations", intuition: "Try digit combinations and compare the resulting numbers.", time: "exponential in digits", space: "O(log n)" },
  ],
  examples: [
    { label: 'Mixed factors', input: '360' },
    { label: 'Prime seven', input: '7' },
    { label: 'Impossible', input: '11' },
    { label: "Smallest n", input: "1" },
    { label: "Power of two", input: "65536" },
    { label: "Prime near the top", input: "99991" },
    { label: "Largest n", input: "100000" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <DigitPeelView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2847Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderStep}
    renderReasoning={({ run, step }) => <>
      <p>Using the largest digits first makes the fewest digits possible, and sorting those digits ascending gives the smallest number with that many digits.</p>
      <p>{run ? `Result: ${run.result}.` : ''}</p>
    </>} />
}
