import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'
import CounterView from './CounterView'

const definition = {
  number: '2620',
  phases: [
    { id: 'start', label: 'Start', description: 'Store the starting number.' },
    { id: 'call', label: 'Call', description: 'Return the current value.' },
    { id: 'advance', label: 'Advance', description: 'Add one for the next call.' },
    { id: 'done', label: 'Result', description: 'All answers recorded.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with init (integer) and calls (how many calls to make)',
  url: 'https://leetcode.com/problems/counter/',
  complexity: 'O(k) time for k calls and O(k) space for the recorded answers.',
  question: "Write a counter factory that returns a function giving the starting value on the first call and one more on each following call.",
  approaches: [
    { name: "Closure over a count", intuition: "Keep one number in a closure and return its current value, then increase it after each call.", time: "O(1) per call", space: "O(1)" },
  ],
  examples: [
    { label: 'Positive', input: '{"init":7,"calls":4}' },
    { label: 'Negative', input: '{"init":-5,"calls":3}' },
    { label: 'Zero start with one call', input: '{"init":0,"calls":1}' },
    { label: 'Lowest start at the call limit', input: '{"init":-20,"calls":10}' },
    { label: 'Highest start at the call limit', input: '{"init":20,"calls":10}' },
    { label: 'Long run: ten calls', input: '{"init":-13,"calls":10}' },
  ],
}

const renderVisual = ({ step }) => <CounterView view={step.view} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Counter() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>The closure keeps one variable alive between calls. Each call reads it before changing it.</p>
      <p>Returning the old value and then incrementing gives n, n+1, n+2, and so on.</p>
    </>} />
}
