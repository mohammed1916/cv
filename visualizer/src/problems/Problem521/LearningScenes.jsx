// Guided-story scenes for Problem 521. Every picture is drawn from the same trace frames the walkthrough uses.

const PHASE_SCENES = ['init', 'compare', 'equal', 'differ']

const SCENE_TEXT = {
  init: 'Both strings and their lengths are read first. The lengths are known before any letter is compared.',
  compare: 'The whole strings are compared. Identical strings share every subsequence, so the check decides everything.',
  equal: 'Identical strings have no uncommon subsequence, so the answer is -1 and the check stops.',
  differ: 'Different strings: the longer string cannot be a subsequence of the other, so its whole length is the answer.',
}

const CELL = {
  base: { minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '3px 5px', borderRadius: 6, border: '1px solid var(--border)' },
  same: { background: 'var(--surface)', color: 'var(--text)' },
  diff: { background: '#fee2e2', color: '#0f172a', fontWeight: 700 },
  longer: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// Two strings drawn one letter per cell. Positions that differ are marked, so the identity check is visible.
function LetterCompare({ a, b, equal }) {
  const width = Math.max(a.length, b.length)
  const cells = Array.from({ length: width }, (_, i) => ({ x: a[i] ?? '', y: b[i] ?? '' }))
  return <div aria-label="Letter by letter comparison" style={{ display: 'flex', flexDirection: 'column', gap: 4, margin: '8px 0' }}>
    {[['a', a], ['b', b]].map(([name, text]) => <div key={name} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
      <span style={{ width: 18 }}>{name}</span>
      {[...text].map((letter, i) => <span key={i} style={{ ...CELL.base, ...(letter !== (name === 'a' ? b[i] : a[i]) ? CELL.diff : CELL.same) }}>{letter}</span>)}
    </div>)}
    <small>{equal ? 'Every position matches, so the strings are identical.' : `Positions where the letters differ: ${cells.map((c, i) => (c.x !== c.y ? i : null)).filter(i => i !== null).join(', ') || 'none within the shorter length'}.`}</small>
  </div>
}

// Two bars for the lengths. The longer bar is highlighted.
function LengthBars({ lengthA, lengthB }) {
  const max = Math.max(lengthA, lengthB, 1)
  return <div aria-label="Lengths" style={{ display: 'flex', flexDirection: 'column', gap: 6, margin: '8px 0' }}>
    {[['a', lengthA], ['b', lengthB]].map(([name, len]) => <div key={name} style={{ display: 'grid', gridTemplateColumns: '24px 1fr 32px', gap: 6, alignItems: 'center' }}>
      <span>{name}</span>
      <div style={{ height: 10, background: 'var(--surface2)', borderRadius: 5, overflow: 'hidden' }}>
        <div style={{ width: `${(len / max) * 100}%`, height: '100%', background: len === max && lengthA !== lengthB ? 'var(--primary)' : '#94a3b8' }} />
      </div>
      <span style={{ fontFamily: 'monospace' }}>{len}</span>
    </div>)}
  </div>
}

function Verdict({ frame }) {
  return <p aria-live="polite">
    Code line {frame.activeLine}. <output>{frame.result === null ? 'Answer not decided yet' : `Answer: ${frame.result}`}</output>
  </p>
}

function ScenePicture({ frame }) {
  if (frame.phase === 'init') return <>
    <LengthBars lengthA={frame.lengthA} lengthB={frame.lengthB} />
    <p>{frame.compare.verdict}</p>
  </>
  if (frame.phase === 'compare') return <LetterCompare a={frame.a} b={frame.b} equal={frame.equal} />
  if (frame.phase === 'equal') return <>
    <LetterCompare a={frame.a} b={frame.b} equal />
    <p>Identical strings: no uncommon subsequence exists.</p>
  </>
  // differ
  const longerIsA = frame.a.length >= frame.b.length
  return <>
    <div aria-label="Longer string" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
      {[...(longerIsA ? frame.a : frame.b)].map((letter, i) => <span key={i} style={{ ...CELL.base, ...CELL.longer }}>{letter}</span>)}
    </div>
    <LengthBars lengthA={frame.lengthA} lengthB={frame.lengthB} />
    <p>The longer string is uncommon, so its length {frame.result} is the answer.</p>
  </>
}

// Each scene is one phase of the trace. The text comes from the frame's own explanation.
export function getLearningSteps({ scene, run }) {
  if (!run || !PHASE_SCENES.includes(scene.id)) return []
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const frames = run ? run.frames.filter(frame => frame.phase === scene.id) : []
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <div className="lus1-learning">
    {frames.map((frame, index) => <section key={index} aria-label={scene.title}>
      <p>{frame.message}</p>
      <ScenePicture frame={frame} />
      <Verdict frame={frame} />
    </section>)}
  </div>
}
