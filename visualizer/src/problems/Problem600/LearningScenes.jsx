// Scene renderer for the guided story. Pictures and beats come from the same trace the walkthrough uses.
import { buildTrace } from './algorithm.js'

export { getLearningSteps }

// Scene ids map to trace phases. Each id lists the phase whose frames it narrates, in trace order.
const SCENE_PHASES = {
  start: { phase: 'start', reason: 'Write n in binary. The bit positions are read from the most significant bit down.' },
  follow: { phase: 'follow', reason: 'A 0 bit keeps the same prefix as the numbers counted so far, so nothing is added here.' },
  choose: { phase: 'choose0', reason: 'A 1 bit allows a 0 in this position instead. The remaining bits are free, so every valid tail of that length is counted.' },
  stop: { phase: 'stop', reason: 'Two 1 bits in a row would make an adjacent pair, so no number matching n can continue past this point.' },
  self: { phase: 'self', reason: 'If the scan never stops, n itself has no adjacent ones, so it is counted too.' },
  done: { phase: 'done', reason: 'The running total is the number of valid integers from 0 to n.' },
}

const TEXT = {
  question: 'Count the integers from 0 up to n whose binary form never has two 1 bits next to each other. The answer is one number for each n.',
  'input-output': 'The input is one whole number n from 0 to 1,000,000,000. The output is how many integers in the range 0 to n have no two adjacent 1 bits.',
}

// Trace frames carry the bit string, the bit index, and the running count. Narration is built from those fields.
function beatsFor(scene, run) {
  const spec = SCENE_PHASES[scene.id]
  if (!spec) {
    return (run?.frames ?? []).map(frame => ({ title: scene.title, narration: frame.message, frame }))
  }
  const frames = (run?.frames ?? []).filter(frame => frame.phase === spec.phase)
  if (!frames.length) return [{ title: scene.title, narration: spec.reason }]
  return frames.map(frame => ({ title: scene.title, narration: `${spec.reason} ${frame.message}`, frame }))
}

export function getLearningSteps({ scene, run } = {}) {
  if (!scene) return []
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id] }]
  return beatsFor(scene, run ?? buildTrace(5))
}

// Bit row for the binary form of n. The current bit has a heavy border, earlier bits are shaded,
// and a 1 bit that is already part of an adjacent pair is marked in red.
function BitRow({ frame }) {
  const bits = frame.bits ?? ''
  const index = frame.index ?? -1
  return <div role="img" aria-label={`Binary form ${bits}`} style={{ display: 'flex', gap: 4, margin: '8px 0' }}>
    {[...bits].map((ch, i) => {
      const current = i === index
      const done = i < index
      return <div key={i} data-bit={ch} data-current={current ? 'yes' : 'no'} style={{
        minWidth: 30, padding: '4px 6px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)',
        border: `${current ? 2 : 1}px solid ${current ? 'var(--text)' : 'var(--border)'}`,
        background: done ? 'color-mix(in srgb, var(--primary) 20%, var(--surface2))' : 'var(--surface2)',
      }}>{ch}</div>
    })}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const narration = beat?.narration ?? getLearningSteps({ scene, run })[0]?.narration
  const frame = beat?.frame
  if (TEXT[scene.id]) return <p>{narration}</p>
  const bits = frame?.bits ?? run?.bits
  const remaining = frame && frame.index >= 0 && bits ? bits.length - frame.index - 1 : null
  return <>
    <p>{narration}</p>
    {bits && <BitRow frame={frame ?? { bits, index: -1 }} />}
    {frame?.index >= 0 && <p>Current bit position: <code>{frame.index}</code>, bit <code>{frame.bit === null || frame.bit === undefined ? '-' : frame.bit ? '1' : '0'}</code>.</p>}
    {remaining !== null && frame.phase === 'choose0' && <p>Free bits after this position: <code>{remaining}</code>.</p>}
    {frame && frame.count !== undefined && <p>Running count: <code>{frame.count}</code>.</p>}
    {frame?.phase === 'done' && <p>Result: <code>{frame.result}</code>.</p>}
  </>
}
