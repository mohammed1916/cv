// Guided-story scenes for Problem 747. Every picture is drawn from a buildTrace frame: the scanned position,
// the largest value with its index, the second largest value and the final doubling test all come from the solver.
import { buildTrace } from './algorithm.js'

// storyGuide.json lists phases but no scenes, so the scene ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are checking' },
  { id: 'intuition-second', title: 'Why only the runner-up matters' },
  { id: 'scan-start', title: 'Start with no top values' },
  { id: 'scan-new-max', title: 'A new largest value pushes the old one down' },
  { id: 'scan-new-second', title: 'A new runner-up' },
  { id: 'scan-skip', title: 'Values below the top two change nothing' },
  { id: 'done', title: 'Compare the largest with twice the runner-up' },
  { id: 'edge-exactly-twice', title: 'Exactly twice still counts' },
  { id: 'edge-single-value', title: 'A single value has no rival' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We want to know whether one value towers over all the others: it must be at least double every other entry. If such a value exists we report its position, otherwise we report -1.',
  'intuition-second': 'Reason first: if the largest value is at least double the second largest, it is automatically at least double everything smaller too. So we never need to compare against every entry; one pass that remembers the top two values, plus the index of the top one, is enough.',
  'scan-start': 'Before reading anything, both top slots are empty and the remembered index is -1.',
  'scan-new-max': 'When a value beats the current largest, the old largest is not thrown away: it slides into the runner-up slot, and the remembered index moves to the new position.',
  'scan-new-second': 'When a value is below the largest but above the runner-up, only the runner-up slot is replaced. The largest and its index stay put.',
  'scan-skip': 'When a value is not above the runner-up, it cannot affect the doubling test, so the top two stay as they were.',
  'done': 'After the last value the top two are final. One comparison decides the answer: is the largest at least twice the runner-up?',
  'edge-exactly-twice': 'The test is "at least twice", so a largest value equal to exactly double the runner-up still wins.',
  'edge-single-value': 'With one value there is no runner-up at all, so the test passes trivially and the answer is index 0.',
}

// Authored edge inputs (not taken from the problem statement).
const EDGE_INPUTS = {
  'edge-exactly-twice': [5, 10, 1],
  'edge-single-value': [7],
}

// Which frames each scene shows. Phase ids from storyGuide.json are accepted as aliases.
const SCENE_FILTERS = {
  'scan-start': f => f.phase === 'start',
  start: f => f.phase === 'start',
  'scan-new-max': f => f.phase === 'new-max',
  'scan-new-second': f => f.phase === 'new-second',
  'scan-skip': f => f.phase === 'skip',
  inspect: f => f.phase === 'skip' || f.phase === 'new-second' || f.phase === 'new-max',
  update: f => f.phase === 'new-max' || f.phase === 'new-second',
  done: f => f.phase === 'done',
}

const show = v => (typeof v === 'number' && Number.isFinite(v) ? v : 'none')

function narrate(frame) {
  return frame.why ?? frame.message ?? ''
}

function beatsFor(frames, title, intro) {
  return frames.map(frame => ({ title, narration: intro ? `${intro} ${narrate(frame)}` : narrate(frame), frame }))
}

export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const title = SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
  const intro = TEXT[scene.id]
  if (EDGE_INPUTS[scene.id]) {
    const sample = buildTrace(EDGE_INPUTS[scene.id])
    const picked = sample.frames.filter(f => f.phase === 'start' || f.phase === 'done' || f.phase === 'new-max')
    return picked.map(frame => ({ title, narration: `${intro} ${narrate(frame)}`, frame, input: sample.input }))
  }
  if (!run?.frames?.length) return intro ? [{ title, narration: intro }] : []
  const filter = SCENE_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    if (frames.length) return beatsFor(frames, title, intro)
    const none = { 'scan-new-second': 'In this run no value ever lands strictly between the top two.', 'scan-skip': 'In this run every value changed one of the top two slots.' }
    return [{ title, narration: `${intro} ${none[scene.id] ?? ''}`.trim(), frame: run.frames.at(-1) }]
  }
  // Overview scenes show the final state of the run.
  return intro ? [{ title, narration: intro, frame: run.frames.at(-1) }] : []
}

const PHASE_COLOR = { 'new-max': '#99f6e4', 'new-second': '#fde68a', skip: '#e2e8f0', start: 'transparent', done: 'transparent' }

// The array with the scanned cell, the largest cell and (when known) a runner-up cell highlighted.
function ValueRow({ nums, frame }) {
  const secondIdx = !Number.isFinite(frame.second) ? -1
    : nums.findIndex((v, idx) => idx <= frame.i && idx !== frame.best && v === frame.second)
  return <div role="list" aria-label="Values" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {nums.map((v, idx) => {
      const scanned = idx === frame.i && frame.phase !== 'done'
      const isBest = idx === frame.best
      const isSecond = idx === secondIdx
      const unread = frame.phase !== 'done' && idx > frame.i
      return <div role="listitem" key={idx} style={{
        minWidth: 38, padding: '6px 4px', textAlign: 'center', borderRadius: 6,
        border: `2px solid ${isBest ? '#0d9488' : isSecond ? '#d97706' : 'var(--border, #cbd5e1)'}`,
        background: scanned ? PHASE_COLOR[frame.phase] : 'var(--surface, #fff)',
        opacity: unread ? 0.45 : 1, fontVariantNumeric: 'tabular-nums',
      }}>
        <div style={{ fontWeight: isBest ? 700 : 400 }}>{v}</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted, #64748b)' }}>{idx}{isBest ? ' top' : isSecond ? ' 2nd' : ''}</div>
      </div>
    })}
  </div>
}

function TopTwo({ frame }) {
  return <dl aria-label="Top two values" style={{ display: 'grid', gridTemplateColumns: 'auto auto', gap: '2px 12px', margin: 0 }}>
    <dt>Largest</dt><dd style={{ margin: 0 }}><output>{show(frame.first)}</output> at index <output>{frame.best}</output></dd>
    <dt>Runner-up</dt><dd style={{ margin: 0 }}><output>{show(frame.second)}</output></dd>
    {frame.phase === 'done' && <><dt>Answer</dt><dd style={{ margin: 0 }}><output>{frame.result}</output></dd></>}
  </dl>
}

function Comparison({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p aria-label="Comparison">
    <b>{left.value}</b> ({left.label}) {op} <b>{right.value}</b> ({right.label}). {verdict}
  </p>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.at(-1)
  const nums = beat?.input ?? run?.input ?? []
  const intro = TEXT[scene?.id] ?? scene?.title
  if (!frame) return <p>{intro}</p>
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <p>{intro}</p>
    <ValueRow nums={nums} frame={frame} />
    <TopTwo frame={frame} />
    <Comparison frame={frame} />
  </div>
}
