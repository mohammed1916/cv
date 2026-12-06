import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// The characters of the string. Positions in the current block are shaded; the current position is outlined.
function CharStrip({ s, index = null, block = 0 }) {
  return <div aria-label="Binary string" style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
    {[...s].map((ch, i) => {
      const inBlock = block > 0 && index !== null && i > index - block && i <= index
      return <div key={i} data-index={i} style={{
        minWidth: 30, padding: '3px 6px', textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)',
        border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--text)' : 'var(--border)'}`,
        background: inBlock ? 'color-mix(in srgb, var(--success) 30%, var(--surface2))' : 'transparent',
      }}>{ch}</div>
    })}
  </div>
}

// Intuition scenes that show the per-position counts the solver adds up.
const COUNT_SCENES = new Set(['ending-count', 'zero-resets', 'running-total'])

export default function LearningScenes({ scene, beat, run }) {
  if (beat?.edge) {
    const { input, answer } = beat.edge
    const shown = input.length > 40 ? `${input.slice(0, 40)}… (${input.length} characters)` : input
    const solved = buildTrace(parseInput(input)).result
    return <>
      <p role="status">{beat.narration}</p>
      <p>Input: <code>{shown}</code> · Answer: <strong>{solved}</strong>{solved === answer ? '' : ' (check the example)'}</p>
      {input.length <= 40 && <CharStrip s={input} />}
    </>
  }
  if (beat?.step) {
    const { index, run: block, total } = beat.step.snapshot
    return <>
      <p role="status">{beat.narration}</p>
      <CharStrip s={run.input.s} index={index} block={block} />
      <p>Block length <strong>{block}</strong> · Running total <strong>{total}</strong></p>
    </>
  }
  if (run && COUNT_SCENES.has(scene.id)) {
    const s = run.input.s
    // Block length after each position, read from the same frames the walkthrough uses.
    const counts = [...s].map(() => 0)
    for (const frame of run.frames) {
      if (frame.snapshot?.index != null && (frame.phase === 'extend' || frame.phase === 'reset')) counts[frame.snapshot.index] = frame.snapshot.run
    }
    const total = run.result
    return <>
      <p role="status">{beat?.narration ?? scene.title}</p>
      <CharStrip s={s} />
      <div aria-label="Substrings ending at each position" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
        {counts.map((count, i) => <div key={i} style={{ minWidth: 30, textAlign: 'center', fontFamily: 'monospace', color: 'var(--text-muted)' }}>
          {count}
        </div>)}
      </div>
      <p>Each position shows how many all-ones substrings end there. Their sum is <strong>{total}</strong>.</p>
    </>
  }
  return <>
    <p role="status">{beat?.narration ?? scene.title}</p>
    {run && <CharStrip s={run.input.s} />}
  </>
}
