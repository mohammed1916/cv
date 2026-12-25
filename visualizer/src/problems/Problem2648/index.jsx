import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { parseInput, buildTrace, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'init', label: 'Start', description: 'Set the first two state values.' },
    { id: 'yield', label: 'Yield', description: 'Hand the current value to the caller.' },
    { id: 'advance', label: 'Advance', description: 'Shift the pair forward.' },
    { id: 'done', label: 'Done', description: 'No more values are produced.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with count (0 to 15)',
  url: 'https://leetcode.com/problems/generate-fibonacci-sequence/',
  complexity: 'O(count) time and O(1) state. Only the last two values are kept.',
  question: "Write a generator that yields the Fibonacci numbers for a given count.",
  approaches: [
    { name: "Iterative generator", intuition: "Keep the last two values and yield their sum each step.", time: "O(count)", space: "O(1)" },
  ],
  examples: [
    { label: 'Six values', input: '{"count":6}' },
    { label: 'Ten values', input: '{"count":10}' },
    { label: 'Zero values', input: '{"count":0}' },
    { label: 'Single value', input: '{"count":1}' },
    { label: 'Largest count: 15 values', input: '{"count":15}' },
  ],
}

const renderVisual = ({ step }) => <>
    <ol aria-label="Yielded values" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
      {step.yielded.map((value, index) => <li key={index} style={{ padding: '4px 10px', border: '1px solid currentColor', borderRadius: 6, fontWeight: index === step.yielded.length - 1 ? 700 : 400 }}>{value}</li>)}
    </ol>
    <output aria-label="Pair state">{`a = ${step.a}, b = ${step.b}`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function GenerateFibonacciSequence() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A generator keeps its local variables between calls. Two values are enough to produce the next term, so the state never grows.</p>
    <p>Each yield pauses the function; the next request resumes right after it.</p>
  </>} />
}
