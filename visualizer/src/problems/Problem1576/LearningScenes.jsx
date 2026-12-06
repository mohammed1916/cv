// Scenes for the guided story. Narration comes from learningSteps.js; pictures come from the same trace.
import { buildTrace } from './algorithm.js'
import { EDGE_EXAMPLES, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const LETTERS = ['a', 'b', 'c']

// The string as cells. The current ? is outlined, and its left and right neighbours are tinted,
// because those are the only two cells the rule checks at this moment.
function StringCells({ chars, index, original }) {
  return <div aria-label="Current string" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {chars.map((ch, k) => {
      const current = k === index
      const neighbour = index !== null && (k === index - 1 || k === index + 1)
      const fixed = original && original[k] !== '?'
      return <div key={k} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
        <small style={{ minHeight: 16, color: 'var(--text-muted)' }}>{current ? 'i' : ''}</small>
        <span className="guided-learning__piece" data-current={current || undefined}
          style={{
            minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
            border: `${current ? 2 : 1}px solid ${current ? 'var(--text)' : 'var(--border)'}`,
            background: neighbour ? 'color-mix(in srgb, var(--primary) 22%, transparent)' : 'var(--surface)',
            color: 'var(--text)', fontWeight: fixed ? 700 : 400,
          }}>{ch}</span>
      </div>
    })}
  </div>
}

// Three candidate letters. A candidate equal to a neighbour is struck out, so the one left is the pick.
function Candidates({ left, right, pick }) {
  return <div aria-label="Candidate letters" style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>Candidates:</span>
    {LETTERS.map(letter => {
      const blocked = letter === left || letter === right
      const chosen = letter === pick
      return <span key={letter} style={{
        minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '3px 6px', borderRadius: 6,
        border: '1px solid var(--border)', fontWeight: chosen ? 700 : 400,
        textDecoration: blocked ? 'line-through' : 'none', opacity: blocked ? 0.5 : 1,
        background: chosen ? 'var(--primary)' : 'var(--surface)', color: chosen ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>{letter}</span>
    })}
  </div>
}

function Walkthrough({ snapshot, original, pick, narration }) {
  const { index, chars } = snapshot
  const onMark = index !== null && original?.[index] === '?'
  const left = index !== null && index > 0 ? chars[index - 1] : null
  const right = index !== null && index + 1 < chars.length ? chars[index + 1] : null
  return <>
    <p>{narration}</p>
    <StringCells chars={chars} index={index} original={original} />
    {onMark && <Candidates left={left} right={right} pick={pick} />}
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  const narration = beat?.narration ?? getLearningSteps({ scene, run })[0]?.narration ?? ''
  const step = beat?.step
  if (step?.snapshot) {
    // The choose frame has already written the pick into the snapshot, so read it from there.
    const pick = step.phase === 'choose' ? step.snapshot.chars[step.snapshot.index] : undefined
    return <Walkthrough snapshot={step.snapshot} original={run?.input?.s ?? run?.input} pick={pick} narration={narration} />
  }
  const input = EDGE_EXAMPLES[scene.id]
  return <>
    <p>{narration}</p>
    {input !== undefined && <>
      <StringCells chars={[...input]} index={null} original={input} />
      <p>Example: <code>{input}</code> gives <code>{buildTrace(input).result}</code>.</p>
    </>}
  </>
}
