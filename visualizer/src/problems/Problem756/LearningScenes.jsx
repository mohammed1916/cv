// Guided-story scenes for Pyramid Transition Matrix. Every pictured beat is a real frame of
// buildTrace, so the stacked rows, the pair being covered, the partial row above and the
// failed-row count all match the solver step for step.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json, so the ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are deciding' },
  { id: 'intuition-rows', title: 'Why we build one row at a time' },
  { id: 'build-index', title: 'Group the patterns by base pair' },
  { id: 'build-row', title: 'Start a new row above' },
  { id: 'build-place', title: 'Choose a block for each pair' },
  { id: 'build-dead', title: 'A pair with no block above it' },
  { id: 'build-fail', title: 'Remember a row that cannot be finished' },
  { id: 'build-memo', title: 'Skip a row already known to fail' },
  { id: 'build-top', title: 'One block left: success' },
  { id: 'done', title: 'Return the answer' },
  { id: 'edge-backtrack', title: 'Backtrack to the next choice' },
  { id: 'edge-memo', title: 'Two paths reach the same failed row' },
  { id: 'edge-no-block', title: 'Stuck on the first row above' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We are given a bottom row of lettered blocks and a list of three-letter patterns. A pattern such as XYZ means block Z may sit on top of the neighbouring pair X then Y. Each row above has one block fewer than the row under it, and every block must rest on a pair that some pattern allows. The question is whether we can keep stacking until a single block sits at the top.',
  'intuition-rows': 'Reason first: whether a row can reach the top depends only on its letters, not on how we got there. So we fill the row above from left to right, trying every allowed block for each pair, and recurse on the finished row. If every choice fails, that row is impossible forever, so we record it and never search it again when another path produces the same letters.',
}

// Authored edge inputs (independently written). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-backtrack': { input: { bottom: 'ABC', allowed: ['ABD', 'ABE', 'BCF', 'EFA'] }, answer: true, note: 'The first choice D above AB leads to the row DF, which has no block above it. The search backs up, tries E instead, and EF supports A at the top.' },
  'edge-memo': { input: { bottom: 'ABCD', allowed: ['ABD', 'ABE', 'BCF', 'CDF', 'DFC', 'EFC', 'FFC'] }, answer: false, note: 'Both DFF and EFF lead to the row CC, which nothing can sit on. The second time CC appears it is already in the failed set, so the search skips it at once.' },
  'edge-no-block': { input: { bottom: 'ABC', allowed: ['ABD', 'BCE'] }, answer: false, note: 'The only row above is DE, and no pattern starts with DE, so the whole search fails after one dead end.' },
}

const PHASE_BY_SCENE = {
  'build-index': 'start',
  'build-row': 'row',
  'build-place': 'place',
  'build-dead': 'dead',
  'build-fail': 'fail',
  'build-memo': 'memo',
  'build-top': 'top',
  done: 'done',
}

const MAX_BEATS = 16

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`
const baseOf = frame => frame.rows[frame.rows.length - 1] ?? ''

// Narration for one frame, built only from fields the trace records.
function narrate(frame, run) {
  const base = baseOf(frame)
  const level = frame.rows.length
  switch (frame.phase) {
    case 'start':
      return `Before stacking anything, each of the ${plural(run.input.allowed.length, 'pattern')} is filed under its two lower letters, so for any pair we can list the blocks that may go on top in one lookup.`
    case 'row':
      return `Row ${level} is "${base}" with ${plural(base.length, 'block')}. The row above it needs ${plural(base.length - 1, 'block')}, one over each neighbouring pair, filled from left to right.`
    case 'place': {
      const pair = base.slice(frame.i, frame.i + 2)
      const left = base.length - 1 - frame.cur.length
      return `Over the pair "${pair}" we try ${frame.cur[frame.cur.length - 1]}, so the row above reads "${frame.cur}". ${left ? `${plural(left, 'pair')} still need a block.` : 'That completes the row, so we recurse on it.'}`
    }
    case 'dead':
      return `No pattern starts with "${base.slice(frame.i, frame.i + 2)}", so nothing can sit above that pair. The partial row "${frame.cur}" is abandoned and the search returns to the most recent choice.`
    case 'fail':
      return `Every choice above "${base}" ran into a dead end, so "${base}" goes into the failed set (now ${plural(frame.failed, 'row')}). Any later path that builds these same letters will stop at once.`
    case 'memo':
      return `"${base}" was already proven impossible on an earlier path, so we back out immediately instead of searching above it again.`
    case 'top':
      return `The row "${base}" is a single block, so the pyramid is complete. True passes back down through every level of the recursion.`
    case 'done':
      return run.result
        ? 'The search found a full pyramid from the bottom row, so the answer is true.'
        : `Every choice for the bottom row failed (${plural(frame.failed, 'row')} recorded as failed), so the answer is false.`
    default:
      return frame.message
  }
}

function toBeats(run, keep, title, limit = MAX_BEATS) {
  const beats = []
  for (const frame of run.frames) {
    if (!keep(frame)) continue
    if (beats.length >= limit) break
    beats.push({ title, narration: narrate(frame, run), frame })
  }
  return beats
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer, note } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return [{ title, narration: note, frame: null, run: trace }, ...toBeats(trace, () => true, title, Infinity).map(beat => ({ ...beat, run: trace }))]
  }
  if (!run?.input || !run.frames) return []
  const phase = PHASE_BY_SCENE[id]
  if (phase) return toBeats(run, f => f.phase === phase, title)
  // Unknown scene id: show the run from the start so the scene is never empty.
  return toBeats(run, () => true, title)
}

const BLOCK = 30

function Block({ letter, tone }) {
  const colors = {
    pair: { background: '#fde68a', borderColor: '#b45309' },
    cur: { background: '#e9d5ff', borderColor: '#9333ea' },
    newest: { background: '#c084fc', borderColor: '#6b21a8', color: '#fff' },
    dead: { background: '#fecaca', borderColor: '#b91c1c' },
    memo: { background: '#cbd5e1', borderColor: '#475569' },
    top: { background: '#bbf7d0', borderColor: '#15803d' },
  }
  return <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: BLOCK, height: BLOCK, margin: 1, border: '2px solid #94a3b8', borderRadius: 4, background: '#f8fafc', fontFamily: 'monospace', fontWeight: 600, boxSizing: 'border-box', ...colors[tone] }}>{letter}</span>
}

// Pyramid picture: committed rows bottom-up, plus the partial row being filled above the newest one.
function PyramidPicture({ frame }) {
  const rows = frame.rows
  const lastIndex = rows.length - 1
  const building = ['place', 'dead'].includes(frame.phase)
  const lines = []
  if (building || (frame.phase === 'row' && frame.cur)) {
    const base = rows[lastIndex]
    const slots = Array.from({ length: base.length - 1 }, (_, k) => k < frame.cur.length ? frame.cur[k] : '')
    lines.push(<div key="partial" aria-label="Partial row above">
      {slots.map((c, k) => <Block key={k} letter={c} tone={c ? (k === frame.cur.length - 1 && frame.phase === 'place' ? 'newest' : 'cur') : (frame.phase === 'dead' && k === frame.i ? 'dead' : undefined)} />)}
    </div>)
  }
  for (let r = lastIndex; r >= 0; r--) {
    const row = rows[r]
    const isLast = r === lastIndex
    const toneAt = k => {
      if (!isLast) return undefined
      if (frame.phase === 'top') return 'top'
      if (frame.phase === 'memo') return 'memo'
      if (frame.phase === 'fail') return 'dead'
      if (building && (k === frame.i || k === frame.i + 1)) return frame.phase === 'dead' ? 'dead' : 'pair'
      return undefined
    }
    lines.push(<div key={r} aria-label={`Row ${r + 1}`}>{[...row].map((c, k) => <Block key={k} letter={c} tone={toneAt(k)} />)}</div>)
  }
  if (!rows.length) return null
  return <div role="img" aria-label="Rows on the current search path, bottom row last" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '8px 0' }}>{lines}</div>
}

function PatternList({ allowed, frame }) {
  const base = frame ? baseOf(frame) : ''
  const pair = frame && frame.i >= 0 ? base.slice(frame.i, frame.i + 2) : ''
  return <p style={{ fontFamily: 'monospace', fontSize: '0.9em' }} aria-label="Allowed patterns">
    {allowed.length ? allowed.map((t, k) => <span key={k} style={{ marginRight: 6, padding: '0 3px', borderRadius: 3, background: pair && t.startsWith(pair) ? '#fde68a' : 'transparent' }}>{t}</span>) : '(no patterns)'}
  </p>
}

function BeatView({ beat, source }) {
  const { frame } = beat
  if (!frame) return <p>{beat.narration}</p>
  return <div>
    <p><strong>{frame.message}</strong></p>
    {source && <PatternList allowed={source.input.allowed} frame={frame} />}
    <PyramidPicture frame={frame} />
    <p>Depth <output>{frame.rows.length}</output>; failed rows remembered <output>{frame.failed}</output></p>
    <p style={{ fontSize: '0.85em' }}>Amber marks the pair being covered and the patterns that fit it; purple is the row being filled; red is a dead end; grey is a row skipped because it already failed; green is the top block.</p>
    <p>{beat.narration}</p>
  </div>
}

// Accepts either a single beat (step-by-step hosts) or a scene (renders every beat of that scene).
export default function LearningScenes({ scene, run, beat }) {
  if (beat) return <BeatView beat={beat} source={beat.run ?? run} />
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p role="status">{run ? 'This step does not occur for the current input.' : 'Enter valid input to see this scene.'}</p>
  const source = beats[0].run ?? run
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own: bottom "{source.input.bottom}".</em></p>}
    <ol>{beats.map((b, index) => <li key={index} style={{ marginBottom: 12 }}><BeatView beat={b} source={source} /></li>)}</ol>
    {!beats[0].run && beats.length >= MAX_BEATS && <p style={{ fontSize: '0.85em' }}>Only the first {MAX_BEATS} matching steps are shown.</p>}
  </>
}
