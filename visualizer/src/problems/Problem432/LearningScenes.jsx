// Guided-story scenes for Problem 432. Every picture is drawn from the trace frames of the
// same run (algorithm.js buildTrace), so the bucket chain shown always matches the code line.
import { buildTrace, parseInput } from './algorithm'

// Own sample run used only when the user's run never reaches a scene's step.
const SAMPLE_INPUT = '[["inc","ab"],["inc","ab"],["inc","c"],["dec","ab"],["getMinKey"],["getMaxKey"],["dec","c"]]'

export const SCENES = [
  { id: 'problem-goal', title: 'The goal' },
  { id: 'start-sentinels', title: 'Start with two sentinels' },
  { id: 'inc-find-bucket', title: 'Increment: find the old bucket' },
  { id: 'inc-check-neighbour', title: 'Increment: check the next bucket' },
  { id: 'inc-move-key', title: 'Increment: move the key' },
  { id: 'dec-find-bucket', title: 'Decrement: find the old bucket' },
  { id: 'dec-check-neighbour', title: 'Decrement: check the previous bucket' },
  { id: 'dec-forget', title: 'Decrement: forget a key at zero' },
  { id: 'query-extremes', title: 'Read an extreme key' },
  { id: 'chosen-strategy', title: 'Why every operation is O(1)' },
]

const SCENE_TEXT = {
  'problem-goal': 'We count string keys. Increments and decrements change one count by one, and we must report a key with the smallest or largest count in constant time. The structure keeps the count buckets in ascending order so the two ends answer those queries.',
  'chosen-strategy': 'Each operation moves one key between neighbouring buckets, or reads an end of the list. A key only ever checks one neighbour, so every operation takes constant time. The map from key to bucket gives the old bucket directly.',
}

// Frame filter for each scene, keyed to the pseudocode line the frame highlights.
const FRAME_FILTERS = {
  'start-sentinels': frame => frame.phase === 'start',
  'inc-find-bucket': frame => frame.phase === 'inc' && frame.activeLine === 4,
  'inc-check-neighbour': frame => frame.phase === 'inc' && frame.activeLine === 5,
  'inc-move-key': frame => frame.phase === 'inc' && frame.activeLine === 7,
  'dec-find-bucket': frame => frame.phase === 'dec' && frame.activeLine === 9,
  'dec-check-neighbour': frame => frame.phase === 'dec' && frame.activeLine === 10,
  'dec-forget': frame => frame.phase === 'dec' && frame.activeLine === 11,
  'query-extremes': frame => frame.phase === 'query',
}

// Frames for a scene from the user's run, or from the sample run when the run never reaches that step.
function framesFor(sceneId, run) {
  const filter = FRAME_FILTERS[sceneId]
  const own = run.frames.filter(filter)
  if (own.length) return { frames: own, sampled: false }
  const sample = buildTrace(parseInput(SAMPLE_INPUT))
  return { frames: sample.frames.filter(filter), sampled: true }
}

// The bucket chain: head sentinel, ascending count buckets, tail sentinel. The moving key is highlighted.
function BucketChain({ frame }) {
  const moving = frame.movingKey
  return <div aria-label="Count buckets" style={{ display: 'flex', gap: 6, alignItems: 'stretch', flexWrap: 'wrap', margin: '8px 0' }}>
    <span style={{ ...SENTINEL }}>head 0</span>
    {frame.buckets.length === 0 && <small>no keys yet</small>}
    {frame.buckets.map(bucket => <span key={bucket.count} style={{ ...BUCKET, borderStyle: bucket.keys.length ? 'solid' : 'dashed' }}>
      <strong>count {bucket.count}</strong>
      <span>{bucket.keys.length === 0 ? 'empty' : bucket.keys.map(key => <b key={key} style={key === moving ? MOVING_KEY : KEY}>{key}</b>)}</span>
    </span>)}
    <span style={{ ...SENTINEL }}>tail infinity</span>
  </div>
}

const SENTINEL = { padding: '6px 8px', border: '1px dashed var(--border)', borderRadius: 6, fontSize: 11, fontFamily: 'monospace', alignSelf: 'center' }
const BUCKET = { display: 'inline-flex', flexDirection: 'column', gap: 4, minWidth: 80, padding: '6px 8px', border: '1px solid var(--border)', borderRadius: 6, fontSize: 12, background: 'var(--surface)' }
const KEY = { display: 'inline-block', padding: '1px 5px', margin: '0 2px', borderRadius: 3, border: '1px solid var(--border)', fontFamily: 'monospace' }
const MOVING_KEY = { ...KEY, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

// Key-to-count table, so each key's count can be checked against its bucket.
function CountTable({ frame }) {
  if (!frame.counts.length) return <small>the key map is empty</small>
  return <div aria-label="Key counts" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {frame.counts.map(({ key, count }) => <span key={key} style={{ ...KEY, fontWeight: key === frame.movingKey ? 700 : 400 }}>{key}: {count}</span>)}
  </div>
}

export default function LearningScenes({ scene, run }) {
  if (!run) return null
  if (SCENE_TEXT[scene.id]) return <p>{SCENE_TEXT[scene.id]}</p>
  const { frames, sampled } = framesFor(scene.id, run)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol style={{ paddingLeft: 18 }}>{frames.map((frame, index) => <li key={index}>
    <p>{frame.why}</p>
    {frame.compare && <p><strong>{frame.compare.left.label}</strong> {frame.compare.left.value} {frame.compare.op} <strong>{frame.compare.right.label}</strong> {frame.compare.right.value}: {frame.compare.verdict}</p>}
    <BucketChain frame={frame} />
    <CountTable frame={frame} />
    <p><small>{frame.currentOp ? `Operation ${frame.currentOp}. ` : ''}{frame.message}{sampled ? ' (Shown on a sample run.)' : ''}</small></p>
  </li>)}</ol>
}

// Narration and frame for each scene. Non-trace scenes carry only text.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (SCENE_TEXT[scene.id]) return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
  const { frames, sampled } = framesFor(scene.id, run)
  if (!frames.length) return [{ title: scene.title, narration: 'This step does not run for the current input.' }]
  return frames.map(frame => ({
    title: scene.title,
    narration: `${frame.why} ${frame.message}${sampled ? ' (Shown on a sample run.)' : ''}`,
    frame,
  }))
}
