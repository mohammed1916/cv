// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const cell = (hot, extra = {}) => ({
  minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
  background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
  ...extra,
})

// Digits drawn as a row of cells. Finished blocks are grouped with dashes between them, the rest is shown after a bar.
function BlockStrip({ blocks = [], rest = '', label = 'Blocks' }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>
    {blocks.map((block, b) => <span key={b} style={{ display: 'inline-flex', gap: 3, border: '1px dashed var(--border)', borderRadius: 8, padding: 3 }}>
      {[...block].map((d, i) => <span key={i} style={cell(false)}>{d}</span>)}
    </span>)}
    {rest !== '' && <>
      {blocks.length > 0 && <span aria-hidden="true">|</span>}
      {[...rest].map((d, i) => <span key={`r${i}`} style={cell(true)}>{d}</span>)}
      <small>{rest.length} left</small>
    </>}
  </div>
}

// The raw input with separators marked, so their removal is visible.
function RawRow({ input }) {
  return <div aria-label="Raw input" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...input].map((ch, i) => {
      const sep = ch === ' ' || ch === '-'
      return <span key={i} style={cell(false, { opacity: sep ? 0.5 : 1, textDecoration: sep ? 'line-through' : 'none' })}>{ch === ' ' ? '␠' : ch}</span>
    })}
  </div>
}

const Sizes = ({ blocks }) => <p>Block sizes: {blocks.map(b => b.length).join(', ') || 'none'}.</p>

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return null

  if (['clean', 'triples', 'tail', 'done'].includes(id)) {
    const frames = run.frames.filter(frame => frame.phase === id)
    return <>
      <BlockStrip blocks={[]} rest={run.digits} label="Digits" />
      {frames.length
        ? <ul>{frames.map((frame, i) => <li key={i}>
            <BlockStrip blocks={frame.snapshot?.blocks ?? []} rest={frame.snapshot?.rest ?? ''} />
            {frame.message}
          </li>)}</ul>
        : <p>This phase does not run for the current input.</p>}
    </>
  }

  if (id === 'input-output' || id === 'expected-output') {
    return <>
      <p>Input (raw):</p>
      <RawRow input={run.input} />
      <p>Digits after removing separators:</p>
      <BlockStrip blocks={[]} rest={run.digits} label="Digits" />
      <p>Output blocks:</p>
      <BlockStrip blocks={run.blocks} rest="" />
      <p>Output: <output>{run.result}</output></p>
    </>
  }

  if (id === 'separators-removed') {
    return <>
      <RawRow input={run.input} />
      <BlockStrip blocks={[]} rest={run.digits} label="Digits" />
      <p>Only the digits are grouped; the struck-through characters never count toward a block.</p>
    </>
  }

  if (id === 'block-size-limit' || id === 'no-singleton') {
    return <>
      <BlockStrip blocks={run.blocks} rest="" />
      <Sizes blocks={run.blocks} />
    </>
  }

  if (id === 'four-tail' || id === 'three-tail' || id === 'two-tail') {
    const tail = run.frames.find(frame => frame.phase === 'tail')
    const before = tail ? tail.snapshot?.blocks ?? [] : run.blocks
    const left = tail ? tail.snapshot?.rest ?? '' : ''
    return tail
      ? <>
          <BlockStrip blocks={before} rest={left} label="Tail before the last step" />
          <BlockStrip blocks={run.blocks.slice(before.length)} rest="" label="Tail blocks" />
          <p>{tail.message}</p>
        </>
      : <p>This tail does not occur for the current input. The next scene shows the tail that does.</p>
  }

  if (id === 'minimum-digits' || id === 'separator-runs') {
    return <>
      <RawRow input={run.input} />
      <BlockStrip blocks={run.blocks} rest="" />
      <p>Result: <output>{run.result}</output></p>
    </>
  }

  if (id === 'greedy-idea' || id === 'why-triples' || id === 'tail-rule' || id === 'chosen-approach') {
    const cuts = run.frames.filter(frame => frame.phase === 'triples')
    return <>
      <BlockStrip blocks={run.blocks} rest="" />
      <p>{cuts.length} triple cut{cuts.length === 1 ? '' : 's'} before the tail for this input.</p>
    </>
  }

  // Alternatives: the picture shows the same digits so the difference is in where the cuts start.
  return <>
    <BlockStrip blocks={[]} rest={run.digits} label="Digits" />
    <BlockStrip blocks={run.blocks} rest="" />
  </>
}
