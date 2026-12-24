import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2139',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with target and maxDoubles',
  url: 'https://leetcode.com/problems/minimum-moves-to-reach-target-score/',
  complexity: 'O(log target) time: each halving removes a doubling, and odd values cost one increment each.',
  question: "Find the fewest moves to reach a target score starting from 1, where a move adds one or doubles the value, with a limit on doublings.",
  approaches: [
    { name: "Work backwards greedily", intuition: "From the target, halve when the value is even and doublings remain, and subtract one otherwise.", time: "O(log target)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed moves', input: '{"target":26,"maxDoubles":3}' },
    { label: 'No doublings', input: '{"target":7,"maxDoubles":0}' },
    { label: 'Plenty of doublings', input: '{"target":40,"maxDoubles":10}' },
    { label: 'Smallest target', input: '{"target":1,"maxDoubles":0}' },
    { label: 'Exact powers of two', input: '{"target":16,"maxDoubles":4}' },
    { label: 'Largest target', input: '{"target":1000000000,"maxDoubles":100}' },
    { label: 'Long run: random large target', input: '{"target":109695608,"maxDoubles":10}' },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => (
        <>
          <RecordStateTable label="Working backwards from the target" columns={['move', 'from', 'to', 'action', 'doublesLeft']} rows={step.rows} activeRow={step.rows.length - 1} />
          <p>Current value: {step.t} · doublings left: {step.doubles} · moves so far: {step.moves}</p>
        </>
      )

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

export default function Problem2139Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"From the target, halve when the value is even and doublings remain, and subtract one otherwise."}</p>}
    />
  );
}
