import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2120',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with n, startPos ([row, col]) and s',
  url: 'https://leetcode.com/problems/execution-of-all-suffix-instructions-staying-in-a-grid/',
  complexity: 'O(m^2) time for m instructions in this straightforward simulation (each start walks its own suffix); O(m) extra space.',
  question: "For each starting instruction in a move string, count how many instructions the robot executes before a move would take it off the grid.",
  approaches: [
    { name: "Simulate from each start", intuition: "From each starting index, run the remaining instructions in order until the next move would leave the grid.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Top edge', input: '{"n":3,"startPos":[0,1],"s":"UDRL"}' },
    { label: 'Short loop', input: '{"n":2,"startPos":[1,0],"s":"RLRD"}' },
    { label: 'Corner start', input: '{"n":2,"startPos":[0,0],"s":"RDLU"}' },
    { label: 'Single instruction', input: '{"n":2,"startPos":[1,1],"s":"U"}' },
    { label: 'Each suffix restarts', input: '{"n":3,"startPos":[0,2],"s":"LLD"}' },
    { label: 'One-cell grid', input: '{"n":1,"startPos":[0,0],"s":"LRUD"}' },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label={`Instructions on a ${run.input.n} x ${run.input.n} grid (l = start, r = current)`} length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.k} roleAt={i => (i === step.start ? 'l start' : i === step.k ? 'r now' : '')} />
          <RecordStateTable label="Robot position and answers" columns={['start', 'position', 'steps so far', 'answers']} rows={[{ start: step.start >= 0 ? step.start : '–', position: `(${step.pos.join(', ')})`, 'steps so far': step.steps ?? '–', answers: step.answer.join(', ') }]} />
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

export default function Problem2120Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"From each starting index, run the remaining instructions in order until the next move would leave the grid."}</p>}
    />
  );
}
