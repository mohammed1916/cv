// Guided-story scenes for Random Pick with Blacklist. Every picture comes from a frame of buildTrace,
// so the remap table, the current draw and the resulting pick match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json yet, so the ids are declared here and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'What a pick must satisfy' },
  { id: 'intuition-remap', title: 'Shrink the range, then patch the holes' },
  { id: 'build-table', title: 'Build the remap table' },
  { id: 'draw', title: 'Resolve each draw with one lookup' },
  { id: 'done', title: 'Collect the picks' },
  { id: 'edge-no-blacklist', title: 'Nothing is blacklisted' },
  { id: 'edge-all-high', title: 'Every blacklisted value is already above m' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'Some numbers in a range from 0 up to n are forbidden. Every pick must land on a permitted number, and each permitted number should be equally likely. Here the random draws are supplied as input so a run can be replayed.',
  'intuition-remap': 'Reason first: if b numbers are forbidden, exactly m = n − b numbers are allowed, so a single draw in [0, m) has the right number of outcomes. The only trouble is forbidden numbers that fall below m. The region [m, n) holds b slots, and it contains exactly as many allowed numbers as there are forbidden numbers below m. Pairing those up gives every draw one fixed allowed answer, with no retries.',
}

// Authored edge inputs (not from the problem statement). Each expected result is checked against the solver.
const EDGE_CASES = {
  'edge-no-blacklist': { input: { n: 3, blacklist: [], draws: [2, 0] }, answer: [2, 0] },
  'edge-all-high': { input: { n: 6, blacklist: [4, 5], draws: [3, 1] }, answer: [3, 1] },
}

const sceneTitle = scene => SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
const pairs = mapping => (mapping.length ? mapping.map(([a, b]) => `${a} → ${b}`).join(', ') : 'empty')

function narrate(frame, input) {
  const m = input.n - input.blacklist.length
  if (frame.phase === 'start') {
    const low = input.blacklist.filter(b => b < m)
    return `With n = ${input.n} and ${input.blacklist.length} forbidden value(s), m = ${m}, so every draw is a number in [0, ${m}). `
      + (low.length
        ? `The forbidden value(s) below m are ${low.join(', ')}. Each is paired, in order, with the next allowed value in [${m}, ${input.n}), giving the table: ${pairs(frame.mapping)}.`
        : `No forbidden value sits below m, so the table stays empty and every draw is already allowed.`)
  }
  if (frame.phase === 'draw') {
    const head = `Draw ${frame.index + 1} is ${frame.draw}. `
    return head + (frame.pick !== frame.draw
      ? `${frame.draw} is a key in the table, which means it is forbidden; the table redirects it to ${frame.pick}, an allowed value at or above ${m}.`
      : `${frame.draw} is not a key in the table, so it is allowed and is kept unchanged.`)
      + ` Picks so far: [${frame.result.join(', ')}].`
  }
  return `Every draw has been resolved with a single table lookup, so the picks in order are [${frame.result.join(', ')}]. None of them is forbidden.`
}

const toBeats = (frames, title, input) => frames.map(frame => ({ title, narration: narrate(frame, input), frame }))

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (JSON.stringify(trace.result) !== JSON.stringify(answer)) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return toBeats(trace.frames, title, trace.input).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  const input = run?.input
  if (!input) return []
  if (id === 'build-table') return toBeats(frames.filter(f => f.phase === 'start'), title, input)
  if (id === 'draw') return toBeats(frames.filter(f => f.phase === 'draw'), title, input)
  if (id === 'done') return toBeats(frames.filter(f => f.phase === 'done'), title, input)
  return toBeats(frames, title, input)
}

const MAX_CELLS = 40

// Number strip 0..n-1: forbidden cells struck, the boundary m marked, the current draw and pick highlighted.
function ValueStrip({ input, frame }) {
  const { n, blacklist } = input
  const m = n - blacklist.length
  if (n > MAX_CELLS) return <p>Range 0–{n - 1} is too wide to draw; boundary m = {m}, {blacklist.length} forbidden value(s).</p>
  const black = new Set(blacklist)
  const size = 26
  const width = n * size + 20
  return <svg role="img" aria-label={`Values 0 to ${n - 1} with boundary at ${m}`} width={width} height={70} viewBox={`0 0 ${width} 70`} style={{ maxWidth: '100%' }}>
    {Array.from({ length: n }, (_, v) => {
      const x = 10 + v * size
      const isDraw = frame?.draw === v
      const isPick = frame?.pick === v
      const fill = isPick ? '#2e7d32' : isDraw ? 'var(--primary, #4338ca)' : black.has(v) ? '#e0e0e0' : 'var(--surface, #fff)'
      const color = isPick || isDraw ? '#fff' : 'currentColor'
      return <g key={v}>
        <rect x={x} y={14} width={size - 2} height={size - 2} fill={fill} stroke="currentColor" strokeWidth="1" />
        <text x={x + (size - 2) / 2} y={30} textAnchor="middle" fontSize="11" fill={color} textDecoration={black.has(v) ? 'line-through' : undefined}>{v}</text>
      </g>
    })}
    <line x1={10 + m * size - 1} y1={6} x2={10 + m * size - 1} y2={46} stroke="#c62828" strokeWidth="2" />
    <text x={10 + m * size + 2} y={62} fontSize="11" fill="#c62828">m = {m}</text>
  </svg>
}

function BeatView({ beat, input }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <ValueStrip input={input} frame={frame} />
    <p>Remap table: <code>{pairs(frame.mapping)}</code>{frame.phase === 'draw' && <> · draw <output>{frame.draw}</output> → pick <output>{frame.pick}</output></>}</p>
    <p>{beat.narration}</p>
  </li>
}

const MAX_BEATS = 30

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  const shown = pictured.slice(0, MAX_BEATS)
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{shown.map((beat, index) => <BeatView key={index} beat={beat} input={(beat.run ?? run).input} />)}</ol>
    {pictured.length > shown.length && <p>{pictured.length - shown.length} further draw(s) follow the same single-lookup rule.</p>}
  </>
}
