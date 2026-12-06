// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const cell = { fontFamily: 'monospace', width: 28, height: 28, display: 'inline-grid', placeItems: 'center', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)' }

// One string as letters; the active start and the compared span are highlighted.
function Letters({ label, text, start, length, mismatches = [], pointer }) {
  return <div style={{ display: 'grid', gap: 4 }}>
    <strong>{label}</strong>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {[...text].map((ch, k) => {
        const inSpan = start !== undefined && k >= start && k < start + (length ?? 0)
        const bad = mismatches.includes(k)
        return <span key={k} data-index={k} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
          <small aria-hidden="true" style={{ minHeight: 14, fontFamily: 'monospace', color: 'var(--primary)' }}>{pointer === k ? pointer_label(pointer, label) : ''}</small>
          <span style={{ ...cell,
            background: bad ? 'color-mix(in srgb, #dc2626 30%, transparent)' : inSpan ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)' }}>{ch}</span>
        </span>
      })}
    </div>
  </div>
}

// Pointer caption: the start index variable name, e.g. "i" for s and "j" for t.
function pointer_label(_pointer, label) {
  return label.startsWith('s') ? 'i' : 'j'
}

function PairPicture({ run, step }) {
  if (!step || step.i === undefined || step.i < 0) return null
  const len = step.len ?? 0
  const mismatches = []
  const { s, t } = run.input
  for (let k = 0; k < len; k++) if (s[step.i + k] !== t[step.j + k]) mismatches.push(k)
  return <div style={{ display: 'grid', gap: 8 }}>
    <Letters label={`s from i = ${step.i}`} text={s} start={step.i} length={len} pointer={step.i} />
    <Letters label={`t from j = ${step.j}`} text={t} start={step.j} length={len} pointer={step.j} />
    {len > 0 && <small>Length {len}, mismatches {step.diffs}{mismatches.length ? ` (positions ${mismatches.join(', ')} of the pair)` : ''}, count {step.snapshot?.count ?? 0}.</small>}
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return null
  const { s, t } = run.input
  const id = scene.id

  if (id === 'input-output') return <><p>Two strings: s = <code>{s}</code>, t = <code>{t}</code>.</p><p>The output is one count. Lengths must match, and exactly one position may differ.</p><output aria-label="Result">Answer: {run.result}</output></>
  if (id === 'expected-count') return <><p role="status">The expected answer for this input is {run.result}.</p></>
  if (id === 'req-same-length' || id === 'req-one-mismatch' || id === 'req-count-positions' || id.startsWith('edge-')) return <>
    <Letters label="String s" text={s} />
    <Letters label="String t" text={t} />
    {id.startsWith('edge-') && <p role="note">Edge case: {scene.title}.</p>}
  </>
  if (id.startsWith('intuition-') || id.startsWith('alt-') || id === 'chosen-grow-with-cutoff') return <p role="status">{beat?.narration ?? ''}</p>
  if (id.startsWith('build-')) return <><PairPicture run={run} step={beat?.step} /><p role="status">{beat?.step?.message ?? ''}</p></>
  return <p>{s} and {t}</p>
}
