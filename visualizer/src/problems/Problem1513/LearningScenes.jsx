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
  return <>
    <p role="status">{beat?.narration ?? scene.title}</p>
    {run && <CharStrip s={run.input.s} />}
  </>
}
