// Guided-story scenes for Falling Squares. Every picture is drawn from a frame of buildTrace, so the
// landed squares, the overlapped squares that set the base and the running tallest height match the solver.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json yet, so the ids are declared here and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'What we report after each drop' },
  { id: 'intuition-overlap', title: 'Only overlapping squares hold a new one up' },
  { id: 'build-start', title: 'Start with an empty line' },
  { id: 'build-drop', title: 'Drop a square onto the tallest overlap' },
  { id: 'done', title: 'Return the tallest heights' },
  { id: 'edge-touching', title: 'Squares that only touch do not stack' },
  { id: 'edge-nested', title: 'A narrow square on a wide one' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'Squares fall one after another onto a flat line. Each one is described by where its left edge sits and how long its side is. A falling square keeps going until it meets the line or the top of a square already there. After every drop we write down the height of the tallest pile so far.',
  'intuition-overlap': 'Reason first: a new square can only be stopped by squares whose horizontal spans share some length with its own span. Of those, the tallest top is the one it hits first, so that top becomes its base and its own top sits one side length higher. Squares that merely touch at an edge share no length, so they never hold it up.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-touching': { input: [[1, 2], [3, 2]], answer: [2, 2] },
  'edge-nested': { input: [[1, 4], [2, 1]], answer: [4, 5] },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

// Narration for one drop frame, built only from fields the trace records.
function dropNarration(frame) {
  const n = frame.index + 1
  const parts = [`Square ${n} has side ${frame.side} and spans [${frame.left}, ${frame.right}).`]
  if (frame.overlaps.length) {
    const list = frame.overlaps.map(o => `square ${o.index + 1} (top ${o.height})`).join(', ')
    parts.push(`It shares length with ${list}. The highest of those tops is ${frame.base}, so that is where it comes to rest.`)
  } else {
    parts.push('No earlier square shares any length with its span, so it falls all the way to the line at height 0.')
  }
  parts.push(`Its top is ${frame.base} + ${frame.side} = ${frame.height}.`)
  if (frame.height > frame.prevBest) parts.push(`That beats the previous tallest height ${frame.prevBest}, so the answer for this drop is ${frame.best}.`)
  else parts.push(`That does not beat the previous tallest height ${frame.prevBest}, so the answer for this drop stays ${frame.best}.`)
  return parts.join(' ')
}

function startNarration() {
  return 'Nothing has landed yet, so the list of placed squares is empty and the tallest height is 0. Each square will be checked against every square placed before it.'
}

function doneNarration(frame) {
  return `All ${frame.placed.length} square(s) have landed. The list of tallest heights recorded after each drop, [${frame.result.join(', ')}], is returned.`
}

function storyBeats(frames, title) {
  return frames.map(frame => ({
    title,
    narration: frame.phase === 'start' ? startNarration(frame) : frame.phase === 'drop' ? dropNarration(frame) : doneNarration(frame),
    frame,
  }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (JSON.stringify(trace.result) !== JSON.stringify(answer)) throw new Error(`Edge scene ${id} expects ${JSON.stringify(answer)}, solver gives ${JSON.stringify(trace.result)}`)
    return storyBeats(trace.frames, title).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  if (id === 'build-start') return storyBeats(frames.filter(f => f.phase === 'start'), title)
  if (id === 'build-drop') return storyBeats(frames.filter(f => f.phase === 'drop'), title)
  if (id === 'done') return storyBeats(frames.filter(f => f.phase === 'done'), title)
  // Unknown scene id: show the whole drop sequence so the scene is never empty.
  return storyBeats(frames, title)
}

// Side view of the line: each landed square is a box from (left, top - side) to (right, top).
function SkylinePicture({ input, frame }) {
  const width = 360
  const height = 170
  const pad = 24
  const minX = Math.min(...input.map(([left]) => left))
  const maxX = Math.max(...input.map(([left, side]) => left + side))
  const finalTrace = buildTrace(input)
  const maxH = Math.max(1, ...finalTrace.frames[finalTrace.frames.length - 1].placed.map(s => s.height))
  const sx = x => pad + ((x - minX) / Math.max(1, maxX - minX)) * (width - 2 * pad)
  const sy = h => height - pad - (h / maxH) * (height - 2 * pad)
  const overlapIds = new Set((frame?.overlaps ?? []).map(o => o.index))
  const placed = frame?.placed ?? []
  return <svg role="img" aria-label="Side view of the squares that have landed" width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: '100%' }}>
    <line x1={pad} y1={sy(0)} x2={width - pad} y2={sy(0)} stroke="currentColor" strokeWidth="2" />
    {frame?.phase === 'drop' && frame.base > 0 && <line x1={pad} y1={sy(frame.base)} x2={width - pad} y2={sy(frame.base)} stroke="#d97706" strokeDasharray="4 3" strokeWidth="1.5" />}
    {frame?.best > 0 && <g>
      <line x1={pad} y1={sy(frame.best)} x2={width - pad} y2={sy(frame.best)} stroke="#be185d" strokeDasharray="2 4" strokeWidth="1" />
      <text x={width - pad} y={sy(frame.best) - 3} textAnchor="end" fontSize="10" fill="#be185d">tallest {frame.best}</text>
    </g>}
    {placed.map(s => {
      const current = frame.phase === 'drop' && s.index === frame.index
      const support = overlapIds.has(s.index)
      const side = s.right - s.left
      const fill = current ? '#be185d' : support ? '#d97706' : 'var(--surface-2, #e5e7eb)'
      const textFill = current || support ? '#fff' : 'currentColor'
      const x = sx(s.left)
      const w = Math.max(2, sx(s.right) - sx(s.left))
      const y = sy(s.height)
      const h = Math.max(2, sy(s.height - side) - sy(s.height))
      return <g key={s.index}>
        <rect x={x} y={y} width={w} height={h} fill={fill} stroke="currentColor" strokeWidth="1" opacity={current || support || frame.phase !== 'drop' ? 1 : 0.7} />
        {w > 14 && h > 12 && <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize="10" fill={textFill}>{s.index + 1}</text>}
      </g>
    })}
    <text x={pad} y={height - 6} fontSize="10" fill="currentColor">{minX}</text>
    <text x={width - pad} y={height - 6} textAnchor="end" fontSize="10" fill="currentColor">{maxX}</text>
  </svg>
}

function BeatView({ beat, input }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame?.message}</strong></p>
    <SkylinePicture input={input} frame={frame} />
    {frame?.phase === 'drop' && <p>Base {frame.base} (dashed amber) + side {frame.side} = top <output>{frame.height}</output>. Supporting squares are amber; the new square is pink.</p>}
    {frame && <p>Tallest after each drop so far: [{frame.result.join(', ')}]</p>}
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} input={(beat.run ?? run).input} />)}</ol>
  </>
}
