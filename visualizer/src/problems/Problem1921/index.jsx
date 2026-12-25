import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1921',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with dist and speed arrays (e.g. {"dist":[1,3,4],"speed":[1,1,1]})',
  url: 'https://leetcode.com/problems/eliminate-maximum-number-of-monsters/',
  complexity: 'O(n log n) time to sort the arrival minutes; the scan is linear.',
  question: "Shoot monsters one per minute so that as many as possible reach you before they arrive.",
  approaches: [
    { name: "Arrival times then sort", intuition: "Compute each monster's arrival minute, sort, and stop at the first time that is not reachable in time.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Tie at minute 1', input: '{"dist":[1,1],"speed":[1,1]}' },
    { label: 'Arrival at a shot minute', input: '{"dist":[1,2,2],"speed":[1,1,1]}' },
    { label: 'Single monster', input: '{"dist":[9],"speed":[2]}' },
    { label: 'Fast and rounded arrivals', input: '{"dist":[5,9,3],"speed":[2,3,10]}' },
    { label: 'Unsorted arrivals', input: '{"dist":[6,2,4],"speed":[1,1,1]}' },
    { label: 'Eight monsters, all eliminated', input: '{"dist":[1,2,3,4,5,6,7,8],"speed":[1,1,1,1,1,1,1,1]}' },
  ],
}

const renderVisual = ({ step }) => <>
  <table aria-label="Arrival race" style={{ borderCollapse: 'collapse' }}>
    <thead><tr><th>Shot</th><th>Shot minute</th><th>Arrival minute</th><th>Outcome</th></tr></thead>
    <tbody>{step.sorted.map((t, i) => {
      const current = i === step.i
      return <tr key={i} style={{ background: current ? 'color-mix(in srgb, var(--primary) 18%, transparent)' : 'transparent' }}>
        <td>{i}</td><td>{i}</td><td>{t}</td><td>{current ? (step.lost ? 'arrives first: loss' : 'shot first') : (i < step.i || step.i < 0 ? 'eliminated' : '')}</td>
      </tr>
    })}</tbody>
  </table>
  {step.result !== null && <output aria-label="Eliminated">Eliminated: {step.result}</output>}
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

export default function Problem1921Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>A monster reaches the city at ceil(distance / speed) minutes, rounding up because a monster partway through a minute has not arrived yet. Only the arrival minutes matter, not the order they were listed in.</p>
      <p>The weapon fires once per minute, so the i-th shot lands at minute i. Sort the arrival minutes and compare each one with its shot. The first position where an arrival is not later than its shot is the first loss, and the count before it is the answer.</p>
      <p>Simulating minute by minute or trying every shot order gives the same answer but does far more work; one sort is enough.</p>
      {step.message && <p>{step.message}</p>}
    </>}
  />
}
