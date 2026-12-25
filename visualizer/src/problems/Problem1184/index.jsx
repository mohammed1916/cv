import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, pythonLineMap, phases } from './algorithm'

// Examples are authored for this page; none is copied from a problem statement. Each is distinct.
const examples = [
  { label: 'Forward arc is the shorter one', input: '{"distance":[2,9,4,6,1],"start":0,"destination":1}' },
  { label: 'Wrap-around arc is shorter', input: '{"distance":[5,2,9,4,1],"start":0,"destination":3}' },
  { label: 'Reversed stops', input: '{"distance":[3,7,1,8,2,6],"start":4,"destination":1}' },
  { label: 'Same stop needs no travel', input: '{"distance":[3,5,2,7],"start":2,"destination":2}' },
  { label: 'Single-edge loop', input: '{"distance":[7],"start":0,"destination":0}' },
  { label: 'Large lengths', input: '{"distance":[10000,9999,10000,1,10000],"start":0,"destination":2}' },
]

const definition = {
  phases, parse: parseInput, build: buildTrace, code, python, pythonLineMap,
  inputLabel: 'Edge lengths, start and destination (JSON object)',
  complexity: 'O(n) time and O(1) extra space for n edges. The trace keeps one frame per edge scan.',
  question: 'Find the shorter of the two distances between two bus stops on a circular route.',
  approaches: [
    { name: 'One direction plus total', intuition: 'Sum the distances in one direction and take the smaller of it and total minus it.', time: 'O(n)', space: 'O(1)' },
  ],
  examples,
}

const renderVisual = ({ run, step }) => {
  const s = step.snapshot
  const lengths = run.input.distance
  return <>
    <IndexedSequence label="Edge lengths around the loop" length={lengths.length} active={s.edge}
      valueAt={i => lengths[i]}
      roleAt={i => step.phase === 'start' || step.phase === 'circle' ? '' : i === s.lo && i < s.hi ? 'l · forward gap' : i === s.hi - 1 && i >= s.lo ? 'r · forward gap' : i >= s.lo && i < s.hi ? 'forward gap' : 'other side'} />
    <table aria-label="Route totals">
      <tbody>
        <tr><th>Loop total</th><td>{s.total}</td></tr>
        <tr><th>Forward gap</th><td>{s.forward}</td></tr>
        {s.other !== undefined && <tr><th>Other side</th><td>{s.other}</td></tr>}
        {s.result !== undefined && <tr><th>Shorter side</th><td>{s.result}</td></tr>}
      </tbody>
    </table>
  </>
}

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

export default function ShortestBusRoute() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Edges between the two stops form one arc of the loop. Everything else forms the opposite arc, so the two arcs together make the whole loop.</p>
    <p>Computing the loop total once gives the other arc by subtraction, so only one pass over the forward edges is needed.</p>
    <p>Stop order comes first: the lower stop is the start of the forward arc, so both arcs are read the same way whichever way the trip is given.</p>
  </>} />
}
