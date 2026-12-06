// Scenes for the guided story. Every picture and beat is drawn from the frames that buildTrace produces.
import { PREFIX } from './algorithm.js'

// Each scene shows the trace frames that match one part of the codec.
const SCENE_FILTERS = {
  'start-empty-maps': frame => frame.phase === 'init',
  'check-known-url': frame => frame.phase === 'lookup',
  'new-code': frame => frame.phase === 'assign',
  'reuse-code': frame => frame.phase === 'encoded' && frame.reused,
  'store-both-ways': frame => frame.phase === 'store',
  'tiny-url-result': frame => frame.phase === 'encoded' && !frame.reused,
  'decode-extract': frame => frame.phase === 'extract',
  'decode-lookup': frame => frame.phase === 'decoded',
  'finish': frame => frame.phase === 'done',
}

// Independently written narration for each scene. Each frame adds its own message and reason.
const SCENE_TEXT = {
  'start-empty-maps': 'Two empty tables and a counter at zero are ready. One table answers encode questions, and the other answers decode questions.',
  'check-known-url': 'Encode first asks whether this long address already has a short code. A repeated address must keep its old code.',
  'new-code': 'A new address takes the counter value as its code. The counter then moves forward so no other address can take the same code.',
  'reuse-code': 'The address was seen before, so its stored code is returned and the counter stays where it is.',
  'store-both-ways': 'The code is recorded in both tables. Encode uses the first table, and decode uses the second to go back.',
  'tiny-url-result': 'The short address is the fixed prefix followed by the code. This is what encode hands back to the caller.',
  'decode-extract': 'Decode ignores the prefix and keeps only the last part of the short address. That part is the key to look up.',
  'decode-lookup': 'The key is looked up in the code table, which returns the original long address.',
  'finish': 'Every address went through encode and then decode, and each one came back unchanged.',
}

// Chooses the trace frames for a scene. A scene with an unknown ID falls back to frames with the same phase name.
function framesForScene(scene, run) {
  const filter = SCENE_FILTERS[scene.id] ?? (scene.phase ? frame => frame.phase === scene.phase : null)
  if (!filter) return []
  return run.frames.filter(filter)
}

// Narration beats for one scene, built from the real trace frames.
export function getLearningSteps({ scene, run }) {
  if (!run || !scene) return []
  const text = SCENE_TEXT[scene.id]
  return framesForScene(scene, run).map(frame => ({
    title: scene.title ?? scene.id,
    narration: [text, frame.message, frame.why].filter(Boolean).join(' '),
    frame,
  }))
}

// Shows one frame: the two maps, the counter, and the URLs for that step.
export default function EncodeAndDecodeTinyURLLearningScene({ beat, run }) {
  const frame = beat?.frame
  if (!frame) return <p>{SCENE_TEXT[beat?.scene?.id] ?? ''}</p>
  const longToCode = frame.urlToCode
  const codeToLong = frame.codeToUrl
  return (
    <div className="guided-learning__scene-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
        <MapList title="Long to code" rows={longToCode} active={frame.url} />
        <MapList title="Code to long" rows={codeToLong} active={frame.code} />
      </div>
      <dl style={{ display: 'grid', gridTemplateColumns: 'max-content 1fr', gap: '4px 12px', margin: 0, fontFamily: 'monospace', fontSize: 13 }}>
        <dt>Counter</dt><dd>{frame.counter}</dd>
        <dt>Long URL</dt><dd>{frame.url ?? '-'}</dd>
        <dt>Code</dt><dd>{frame.code ?? '-'}</dd>
        <dt>Tiny URL</dt><dd>{frame.tinyUrl ?? '-'}</dd>
        <dt>Decoded</dt><dd>{frame.decoded ?? '-'}</dd>
      </dl>
      <small>Prefix: {PREFIX}</small>
    </div>
  )
}

function MapList({ title, rows, active }) {
  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: 6, padding: 8 }}>
      <strong style={{ fontSize: 13 }}>{title}</strong>
      {rows.length === 0 && <div style={{ fontSize: 12, opacity: 0.7 }}>Empty</div>}
      {rows.map(([key, value]) => (
        <div key={String(key)} style={{ display: 'flex', gap: 8, fontFamily: 'monospace', fontSize: 12, wordBreak: 'break-all',
          background: key === active ? '#fef3c7' : 'transparent' }}>
          <span style={{ minWidth: 28 }}>{String(key)}</span>
          <span>{String(value)}</span>
        </div>
      ))}
    </div>
  )
}
