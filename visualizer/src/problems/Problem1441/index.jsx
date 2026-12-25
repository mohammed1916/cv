import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, phases, code, python, pythonLineMap } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1441',
  inputLabel: 'Object with target (increasing) and n',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  question: "Simulate pushes and pops that build a target sequence from 1 to n.",
  approaches: [
    { name: "Push and pop simulation", intuition: "Push each number and pop it when it is not part of the target.", time: "O(n)", space: "O(target)" },
  ],
  examples: [
    { label: 'Mixed gaps', input: '{"target":[2,3,5],"n":6}' },
    { label: 'Single value', input: '{"target":[1],"n":1}' },
    { label: 'Late single value', input: '{"target":[7],"n":8}' },
    { label: 'Stops early', input: '{"target":[1,2],"n":5}' },
    { label: 'Largest n', input: '{"target":[100],"n":100}' },
    { label: 'Scattered targets', input: '{"target":[4,9,10,21,30],"n":30}' },
  ],
  complexity: 'Time O(n) · Space O(target length) for the kept stack.',
  url: 'https://leetcode.com/problems/build-an-array-with-stack-operations/',
}

const slot = (filled, active) => ({
  display: 'inline-block', minWidth: 34, margin: 2, padding: '4px 8px', borderRadius: 6, textAlign: 'center',
  border: active ? '2px solid #0891b2' : '1px solid currentColor',
  background: filled ? 'rgba(8,145,178,0.22)' : 'transparent',
})

function StreamVisual({ step }) {
  const { target, n, index, stack, next, ops, skipped } = step.snapshot
  const numbers = Array.from({ length: n }, (_, i) => i + 1)
  return <div style={{ padding: 8 }}>
    <h4>Stream of numbers 1 to {n}</h4>
    <div>{numbers.map(v => <span key={v} style={slot(target.includes(v), v === skipped || v === next)}>{v}</span>)}</div>
    <p>Blue = in the target · outlined = the stream's current number ({next <= n ? next : 'done'})</p>
    <h4>Kept stack</h4>
    <div>{stack.length ? stack.map(v => <span key={v} style={slot(true, false)}>{v}</span>) : <em>empty</em>}</div>
    <h4>Operations</h4>
    <div>{ops.length ? ops.map((op, i) => <span key={i} style={{ margin: 2 }}>{op}</span>) : <em>none yet</em>}</div>
    {index !== null && <p>Target index {index}</p>}
  </div>
}

const renderVisual = ({ step }) => <StreamVisual step={step} />
const renderReasoning = () => <p>A value that the target skips is pushed and popped; a value the target needs is pushed and left in place.</p>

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

export default function BuildArrayWithStack() {
  return (
    <GuidedProblemWorkspace
      definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
