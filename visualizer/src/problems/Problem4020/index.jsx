import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The elevator starts at floor 0.' },
    { id: 'serve', label: 'Serve', description: 'Move to the next requested floor.' },
    { id: 'done', label: 'Complete', description: 'Report the total time.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Building and requests (JSON object with n and requests)',
  url: 'https://leetcode.doocs.org/en/lc/4020/',
  complexity: 'O(k) time for k requests and O(1) extra space.',
  question: "Add up the floors the elevator crosses while serving requests in order.",
  approaches: [
    { name: "Sequential sum", intuition: "Add the distance between consecutive floors along the request order.", time: "O(k)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":6,"requests":[5,0,3,3]}' },
    { label: 'Example 2', input: '{"n":4,"requests":[3,3,1]}' },
    { label: "One floor", input: "{\"n\":1,\"requests\":[0]}" },
    { label: "Repeated floor request", input: "{\"n\":5,\"requests\":[2,2,2]}" },
    { label: "Lowest and highest floors", input: "{\"n\":100,\"requests\":[0,99,0,99]}" },
    { label: "Long run: 100 requests", input: "{\"n\":100,\"requests\":[9,83,43,27,18,55,20,99,88,92,98,76,56,45,51,8,6,23,37,77,35,72,98,5,16,36,14,10,51,98,69,87,99,86,62,93,34,97,47,39,12,68,18,60,37,84,8,27,90,7,54,99,12,14,3,80,15,17,73,6,77,96,5,8,24,39,76,58,94,94,73,0,64,93,51,14,46,92,27,90,35,3,52,96,44,6,46,57,63,15,73,4,53,31,76,33,40,63,29,87]}" },
  ],
}

// Floor shaft: one row per floor, the elevator's floor and the next request are marked. Large buildings show text only.
function FloorShaft({ n, floor, target }) {
  if (n > 40) return <output aria-label="Elevator">{`Floor ${floor}${target === null ? '' : `, next request ${target}`}`}</output>
  return <div aria-label={`Floors 0 to ${n - 1}`} role="img">
    {Array.from({ length: n }, (_, k) => n - 1 - k).map(f => <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, height: 22 }}>
      <span style={{ width: 32, textAlign: 'right', fontSize: 12, color: 'var(--text-muted)' }}>{f}</span>
      <span style={{ width: 140, height: 2, background: 'var(--text-muted)', opacity: 0.4 }} />
      <span style={{ fontSize: 12, color: 'var(--text)', fontWeight: f === floor ? 700 : 400 }}>
        {f === floor ? 'elevator' : ''}{f === target && f !== floor ? 'next request' : ''}
      </span>
    </div>)}
  </div>
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Requests in order" length={run.input.requests.length} valueAt={i => run.input.requests[i]} active={step.index} />
    <FloorShaft n={run.input.n} floor={step.floor} target={step.index >= 0 ? run.input.requests[step.index] : null} />
    <output aria-label="Elevator">{`Floor ${step.floor}, time ${step.time}`}</output>
  </>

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

export default function ElevatorRequestsI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p>The elevator serves requests in order, so the time for each leg is the distance between the current floor and the next request.</p>
    <p>A request on the current floor adds no time.</p>
  </>} />
}
