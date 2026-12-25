import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import FoldView from './FoldView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2626',
  phases: [
    { id: 'start', label: 'Start', description: 'Set the accumulator to init.' },
    { id: 'step', label: 'Combine', description: 'Combine the accumulator with one element.' },
    { id: 'done', label: 'Result', description: 'The final accumulator.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (up to 8 whole numbers), init, and fn ("sum" or "squareSum")',
  url: 'https://leetcode.com/problems/array-reduce-transformation/',
  complexity: 'O(n) time and O(1) extra space for n elements.',
  question: "Given an array, a reducer, and an initial value, produce the value obtained by applying the reducer across the array from left to right.",
  approaches: [
    { name: "Left fold loop", intuition: "Start from the initial value and apply the reducer to each element in order.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Sum', input: '{"nums":[2,5,1],"init":3}' },
    { label: 'Squares', input: '{"nums":[2,-3],"init":10,"fn":"squareSum"}' },
    { label: 'Empty', input: '{"nums":[],"init":7}' },
    { label: 'Single value', input: '{"nums":[4],"init":0}' },
    { label: 'Equal values squared', input: '{"nums":[3,3,3],"init":0,"fn":"squareSum"}' },
    { label: 'Limit values and init', input: '{"nums":[-9,9,-9,9,-9,9,-9,9],"init":-99,"fn":"squareSum"}' },
    { label: 'Long run: eight values', input: '{"nums":[-6,7,5,-1,5,9,-8,-5],"init":42}' },
  ],
}

const renderVisual = ({ step }) => <FoldView view={step.view} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ArrayReduceTransformation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>A reduce keeps one running value. Each element is combined with that value, and the result becomes the next running value.</p>
      <p>The reducer is chosen by name in this visualization. With no elements, the initial value is returned unchanged.</p>
    </>} />
}
