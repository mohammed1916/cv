import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import WindowHitView from './WindowHitView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '3511',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Array of integers, for example [2,-3,1,4,-5,2]',
  url: 'https://leetcode.com/problems/make-a-positive-array/',
  complexity: 'O(n^3) time for n values in this trace: every window is summed directly. The replacement choice is a greedy stab of intervals sorted by right end, O(w log w) for w bad windows. The visualization caps the array at 10 values.',
  question: "Make an array positive by replacing windows with positive values at the fewest cost.",
  approaches: [
    { name: "Greedy interval stabbing", intuition: "Sort bad windows by right end and place replacements greedily.", time: "O(n^3)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two overlapping dips', input: '[2,-3,1,4,-5,2]' },
    { label: 'Already positive', input: '[3,1,2,5]' },
    { label: 'One deep dip', input: '[1,1,-7,1,1]' },
    { label: 'Single value', input: '[-9]' },
    { label: 'Equal values', input: '[4,4,4]' },
    { label: 'Extremes', input: '[9,-9,9,-9,9,-9,9,-9,9,-9]' },
    { label: 'Descending run', input: '[9,8,7,6,5,4,3,2,1,0]' },
    { label: 'Long run: 10 values', input: '[-2,3,-2,9,-5,-6,8,-8,-5,-4]' },
  ],
}

const renderVisualStep = ({ run, step }) => <WindowHitView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MakeAPositiveArrayVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
