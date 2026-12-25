import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'
import ComposeView from './ComposeView'

const definition = {
  number: '2629',
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the input.' },
    { id: 'apply', label: 'Apply', description: 'Apply one function, from the last to the first.' },
    { id: 'done', label: 'Result', description: 'The composed value.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with fns (any of inc, dbl, sq; applied right to left) and x',
  url: 'https://leetcode.com/problems/function-composition/',
  complexity: 'O(k) time for k functions and O(1) extra space.',
  question: "Given a list of functions, return one function that applies them from right to left to its input.",
  approaches: [
    { name: "Reduce from the right", intuition: "Start with the input and apply each function from the last to the first.", time: "O(k)", space: "O(1)" },
  ],
  examples: [
    { label: 'Chain', input: '{"fns":["inc","dbl","sq"],"x":2}' },
    { label: 'Empty', input: '{"fns":[],"x":5}' },
    { label: 'Single function', input: '{"fns":["inc"],"x":0}' },
    { label: 'Repeated doubling', input: '{"fns":["dbl","dbl"],"x":3}' },
    { label: 'Limit input with five steps', input: '{"fns":["sq","sq","inc","dbl","sq"],"x":-99}' },
    { label: 'Long run: five steps', input: '{"fns":["dbl","inc","sq","inc","dbl"],"x":7}' },
  ],
}

const renderVisual = ({ step }) => <ComposeView view={step.view} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function FunctionComposition() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>The composed function is f(g(h(x))): the rightmost function sees the input first and each function feeds its result to the one on its left.</p>
      <p>With no functions the composition is the identity, so the input comes straight back.</p>
    </>} />
}
