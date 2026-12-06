// Guided-story scenes for Count Binary Substrings. Every picture comes from a frame of buildTrace, so
// the highlighted pair of runs, the minimum added and the running total match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. storyGuide.json lists phases but no scene ids, so the ids are declared here and exported.
// storyGuide phase names (inspect, update) are accepted as aliases for the pair scene.
export const SCENES = [
  { id: 'problem-goal', title: 'What counts as a valid substring' },
  { id: 'intuition-runs', title: 'Only neighbouring runs matter' },
  { id: 'build-runs', title: 'Split the string into runs' },
  { id: 'build-pair', title: 'Each boundary adds the shorter run' },
  { id: 'done', title: 'Return the total' },
  { id: 'edge-alternating', title: 'Alternating bits' },
  { id: 'edge-single-run', title: 'Only one run' },
  { id: 'edge-unequal', title: 'Unequal neighbouring runs' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))
const ALIASES = { start: 'build-runs', inspect: 'build-pair', update: 'build-pair', pair: 'build-pair' }

const TEXT = {
  'problem-goal': 'We look at a string of 0s and 1s and count the pieces of it that consist of one block of a single bit immediately followed by a block of the other bit, with both blocks the same length. A piece like 0011 qualifies; 0101 does not, because it switches bits more than once.',
  'intuition-runs': 'Reason first: a qualifying piece switches bits exactly once, so it straddles exactly one boundary between two neighbouring runs. If those runs have lengths a and b, we can take 1, 2, ... up to min(a, b) characters from each side of the boundary, which gives min(a, b) pieces. Summing that over every boundary counts each piece exactly once.',
}

// Authored edge inputs (not from the problem statement). Expected totals are checked against the solver.
const EDGE_CASES = {
  'edge-alternating': { input: '101010', answer: 5 },
  'edge-single-run': { input: '1111', answer: 0 },
  'edge-unequal': { input: '0000011', answer: 2 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

function runLabel(runChars, runs, k) {
  return `${runChars[k]}×${runs[k]}`
}

function narrate(frame, runChars) {
  if (frame.phase === 'start') {
    const labels = frame.runs.map((_, k) => runLabel(runChars, frame.runs, k))
    if (frame.runs.length === 1) return `The whole string is a single run (${labels[0]}). With no boundary between different bits there is nothing to pair, so the loop over boundaries will not run.`
    return `Scanning left to right, equal neighbouring characters are merged into runs: ${labels.join(', ')}. That gives ${frame.runs.length - 1} boundary(ies) to examine, and the total starts at 0.`
  }
  if (frame.phase === 'pair') {
    const k = frame.index
    const a = frame.runs[k - 1]
    const b = frame.runs[k]
    const before = frame.total - frame.add
    const limit = a === b ? `Both runs have length ${a}, so every size from 1 to ${a} fits.` : `The shorter side has ${frame.add} character(s), so no matched piece can be longer than ${frame.add} per side.`
    return `Boundary ${k}: run ${runLabel(runChars, frame.runs, k - 1)} meets run ${runLabel(runChars, frame.runs, k)}. ${limit} min(${a}, ${b}) = ${frame.add}, so the total grows from ${before} to ${frame.total}.`
  }
  if (frame.runs.length === 1) return `There were no boundaries to count, so the total stays ${frame.result} and that is returned.`
  return `Every boundary has been counted, so the loop ends and the total ${frame.result} is returned.`
}

function beatsFor(frames, runChars, title) {
  return frames.map(frame => ({ title, narration: narrate(frame, runChars), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const rawId = scene?.id
  const id = ALIASES[rawId] ?? rawId
  const title = sceneTitle({ ...(scene ?? {}), id })
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return beatsFor(trace.frames, trace.runChars, title).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  const runChars = run?.runChars ?? []
  if (id === 'build-runs') return beatsFor(frames.filter(f => f.phase === 'start'), runChars, title)
  if (id === 'build-pair') return beatsFor(frames.filter(f => f.phase === 'pair'), runChars, title)
  if (id === 'done') return beatsFor(frames.filter(f => f.phase === 'done'), runChars, title)
  // Unknown scene id: show the whole trace so the scene is never empty.
  return beatsFor(frames, runChars, title)
}

const BOX = 22
const MAX_CHARS = 48

// Draw the string as blocks grouped by run; highlight the two runs of the current boundary and,
// inside them, the characters nearest the boundary that form the largest matched piece.
function RunStrip({ frame, runChars }) {
  const runs = frame.runs
  const total = runs.reduce((sum, n) => sum + n, 0)
  if (total > MAX_CHARS) return <RunLengths frame={frame} runChars={runChars} />
  const k = frame.phase === 'pair' ? frame.index : null
  const cells = []
  let x = 0
  runs.forEach((len, r) => {
    for (let c = 0; c < len; c++) {
      const inLeft = k !== null && r === k - 1 && c >= len - frame.add
      const inRight = k !== null && r === k && c < frame.add
      const inPair = k !== null && (r === k - 1 || r === k)
      const fill = inLeft || inRight ? '#0891b2' : inPair ? '#a5f3fc' : runChars[r] === '1' ? '#e2e8f0' : '#f8fafc'
      cells.push(<g key={`${r}-${c}`}>
        <rect x={x} y={4} width={BOX - 2} height={BOX} rx={3} fill={fill} stroke="#475569" strokeWidth={0.8} />
        <text x={x + (BOX - 2) / 2} y={4 + BOX / 2 + 4} textAnchor="middle" fontSize={12} fill={inLeft || inRight ? '#fff' : '#0f172a'}>{runChars[r]}</text>
      </g>)
      x += BOX
    }
    cells.push(<text key={`len-${r}`} x={x - (len * BOX) / 2 - 1} y={4 + BOX + 14} textAnchor="middle" fontSize={11} fill="#334155">{len}</text>)
    if (r < runs.length - 1) {
      const isCurrent = k !== null && r === k - 1
      cells.push(<line key={`b-${r}`} x1={x - 1} x2={x - 1} y1={0} y2={BOX + 8} stroke={isCurrent ? '#dc2626' : '#94a3b8'} strokeWidth={isCurrent ? 2.5 : 1} />)
    }
  })
  return <svg role="img" aria-label="String grouped into runs" width={x + 4} height={BOX + 26}>{cells}</svg>
}

function RunLengths({ frame, runChars }) {
  const k = frame.phase === 'pair' ? frame.index : null
  const shown = frame.runs.map((len, r) => {
    const label = `${runChars[r]}×${len}`
    return r === k - 1 || r === k ? `[${label}]` : label
  })
  return <p aria-label="Run lengths"><code>{shown.join('  ')}</code></p>
}

function BeatView({ beat, runChars }) {
  const { frame } = beat
  return <li>
    <RunStrip frame={frame} runChars={runChars} />
    {frame.compare && <p><strong>{frame.compare.left.label}</strong> {frame.compare.left.value} {frame.compare.op} <strong>{frame.compare.right.label}</strong> {frame.compare.right.value}: {frame.compare.verdict}</p>}
    <p>{beat.narration}</p>
    <p><strong>Total:</strong> {frame.total}{frame.add !== undefined ? ` (+${frame.add})` : ''}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input ({JSON.stringify(beats[0].run.input)}) so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} runChars={(beat.run ?? run).runChars} />)}</ol>
  </>
}
