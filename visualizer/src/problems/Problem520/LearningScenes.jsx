// Guided-story scenes for Detect Capital. Every picture is drawn from the frames of the same run the code walkthrough uses.

const SCENES = {
  letters: { title: 'Read the letters', phases: ['init'] },
  'all-upper': { title: 'Test all uppercase', phases: ['all-upper'] },
  'all-lower': { title: 'Test all lowercase', phases: ['all-lower'] },
  'title-case': { title: 'Test title case', phases: ['title'] },
  decision: { title: 'Decide the answer', phases: ['accept', 'reject'] },
}

// One beat per frame that belongs to the scene. A scene the run never reaches returns no beats,
// so the story shows its authored fallback text instead of an invented picture.
export function getLearningSteps({ scene, run }) {
  const definition = SCENES[scene?.id]
  if (!run || !definition) return []
  return run.frames
    .filter(frame => definition.phases.includes(frame.phase))
    .map(frame => ({ title: definition.title, narration: frame.why, frame }))
}

const wordOf = (run, frame) => frame?.word ?? run?.input ?? ''
const isUpper = ch => ch === ch.toUpperCase() && ch !== ch.toLowerCase()
const isLower = ch => ch === ch.toLowerCase() && ch !== ch.toUpperCase()

const CHIP = {
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 34, padding: '6px 8px',
  border: '2px solid var(--border)', borderRadius: 6, fontFamily: 'monospace', fontWeight: 700, fontSize: 16,
  background: 'var(--surface)', color: 'var(--text)',
}
const CHIP_HOT = { background: 'var(--primary)', borderColor: 'var(--primary)', color: 'var(--on-primary, #fff)' }
const CHIP_BAD = { background: '#fee2e2', borderColor: '#ef4444', color: '#0f172a' }

// Letter chips. Each chip is labelled upper or lower; flagged chips are the ones that break the current shape.
function Chips({ word, isHot = () => false, isBad = () => false, label = 'Letters of the word' }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...word].map((letter, index) => {
      const style = isBad(letter, index) ? CHIP_BAD : isHot(letter, index) ? CHIP_HOT : null
      return <span key={index} style={{ ...CHIP, ...style }}>
        {letter}<small style={{ fontSize: 10, fontWeight: 500 }}>{isUpper(letter) ? 'upper' : 'lower'}</small>
      </span>
    })}
  </div>
}

// Two counts side by side, with the comparison the frame made and its verdict.
function CompareBox({ compare }) {
  if (!compare) return null
  const { left, right, op, verdict } = compare
  return <figure aria-label="Comparison" style={{ margin: '8px 0', display: 'flex', flexDirection: 'column', gap: 6 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontFamily: 'monospace' }}>
      <span style={{ ...CHIP, minWidth: 0 }}>{left.label}: {left.value}</span>
      <strong>{op}</strong>
      <span style={{ ...CHIP, minWidth: 0 }}>{right.label}: {right.value}</span>
    </div>
    <figcaption>{verdict}</figcaption>
  </figure>
}

// The three shape checks, as they stand at this frame.
function CheckCards({ checks }) {
  const cards = [['allUpper', 'All uppercase'], ['allLower', 'All lowercase'], ['titleCase', 'Title case']]
  return <div aria-label="Pattern checks" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: 8, margin: '8px 0' }}>
    {cards.map(([key, name]) => {
      const value = checks?.[key]
      const text = value === null || value === undefined ? 'not yet checked' : value ? 'matches' : 'does not match'
      const style = value === null || value === undefined ? {} : value ? { background: '#dcfce7', borderColor: '#22c55e', color: '#0f172a' } : CHIP_BAD
      return <div key={key} style={{ padding: 8, border: '1px solid var(--border)', borderRadius: 6, fontSize: 12, ...style }}>
        <strong>{name}</strong><div>{text}</div>
      </div>
    })}
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame ?? getLearningSteps({ scene, run })[0]?.frame
  if (!frame) return <p>This check is not needed for the current input.</p>
  const word = wordOf(run, frame)
  const id = scene?.id

  if (id === 'letters') {
    const upper = [...word].filter(isUpper).length
    return <section aria-label="Letters">
      <Chips word={word} />
      <p>{upper} uppercase and {word.length - upper} lowercase letters, so each shape is tested against these counts.</p>
    </section>
  }

  if (id === 'all-upper' || id === 'all-lower') {
    const want = id === 'all-upper' ? isUpper : isLower
    return <section aria-label="Shape check">
      <Chips word={word} isHot={ch => want(ch)} isBad={ch => !want(ch)} />
      <CompareBox compare={frame.compare} />
    </section>
  }

  if (id === 'title-case') {
    const rest = word.slice(1)
    const firstOk = isUpper(word[0])
    return <section aria-label="Title-case check">
      <Chips word={word}
        isHot={(ch, i) => i === 0 && firstOk}
        isBad={(ch, i) => (i === 0 ? !firstOk : !isLower(ch))} />
      <p>First letter: <strong>{word[0]}</strong>. Remaining {rest.length} letter{rest.length === 1 ? '' : 's'} must all be lowercase.</p>
      <CompareBox compare={frame.compare} />
    </section>
  }

  // Decision: show the final three checks and the answer.
  const valid = frame.result === true
  return <section aria-label="Decision">
    <Chips word={word} isHot={() => valid} isBad={() => !valid} />
    <CheckCards checks={frame.checks} />
    <div role="status" style={{ padding: 10, border: '1px solid var(--border)', borderRadius: 6, fontWeight: 700, textAlign: 'center', color: valid ? '#15803d' : '#b91c1c' }}>
      {valid ? 'Valid capital usage' : 'Invalid capital usage'}
    </div>
  </section>
}
