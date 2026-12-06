// Guided-story scenes for Problem 507. Every picture is drawn from the trace frames of the same run,
// so each scene matches the pseudocode line it narrates. Frame fields used: phase, i, j, total,
// divisors, isPerfect, compare and why.

const SCENE_TEXT = {
  'pn-input': 'The input is one whole number num from 1 to 10^8. The task is to decide whether num equals the sum of its proper divisors, meaning the divisors smaller than num itself.',
  'pn-small': 'A number below 2 is never perfect, because 1 has no proper divisors and the sum is 0. The function returns false before any scanning.',
  'pn-scan': 'The scan tests candidates i from 2 while i × i ≤ num. Any divisor above √num pairs with one below it, so this range finds every divisor pair.',
  'pn-pair': 'When i divides num, i is a proper divisor and joins the sum. Its partner num / i is added too, unless it equals i, in which case it is the square root and is counted only once.',
  'pn-decide': 'The scan has finished, so the sum of proper divisors is compared with num. The verdict is true only when the two values are equal.',
}

// Which trace frames each scene replays. Scenes without matching frames fall back to their text.
const FILTERS = {
  'pn-small': frame => frame.phase === 'guard',
  'pn-scan': frame => frame.phase === 'scan',
  'pn-pair': frame => frame.phase === 'divisor' || frame.phase === 'pair',
  'pn-decide': frame => frame.phase === 'decide' || frame.phase === 'done',
}

const TITLES = {
  'pn-input': 'Number to check',
  'pn-small': 'Small input',
  'pn-scan': 'Scan i',
  'pn-pair': 'Paired divisors',
  'pn-decide': 'Compare the sum',
}

// Narration for each beat. A beat is one trace frame, so the text and picture always describe the same step.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  const title = scene.title || TITLES[id] || id
  if (!run) return []
  const filter = FILTERS[id]
  if (!filter) return [{ title, narration: SCENE_TEXT[id] ?? title }]
  const frames = run.frames.filter(filter)
  if (!frames.length) return [{ title, narration: SCENE_TEXT[id] ?? title }]
  return frames.map(frame => ({ title, narration: frame.why, frame }))
}

const CARD = { border: '1px solid var(--border)', borderRadius: 6, padding: '8px 10px', background: 'var(--surface)', color: 'var(--text)' }
const BIG = { fontFamily: 'monospace', fontSize: 22, fontWeight: 700 }
const CHIP = { fontFamily: 'monospace', fontWeight: 700, padding: '4px 8px', borderRadius: 6, border: '1px solid #10b981', background: '#dcfce7', color: '#065f46' }
const HOT_CHIP = { ...CHIP, background: 'var(--primary)', color: 'var(--on-primary, #fff)', borderColor: 'var(--primary)' }
const MUTED = { fontSize: 12, color: 'var(--text-muted)', margin: 0 }

function NumberCard({ num }) {
  return <div style={{ ...CARD, textAlign: 'center', border: '2px solid #10b981' }}>
    <span style={MUTED}>Number to check</span>
    <div style={BIG}>{num}</div>
  </div>
}

// Scan: the loop bound i × i ≤ num, the current candidate, and whether it divides num.
function ScanView({ run, frame }) {
  const num = run.input
  const i = frame.i ?? 2
  const square = i * i
  const within = square <= num
  const divides = num % i === 0
  return <>
    <NumberCard num={num} />
    <div style={{ ...CARD, marginTop: 10 }}>
      <span style={MUTED}>Loop test</span>
      <p style={{ margin: '4px 0', fontFamily: 'monospace' }}>i × i = {square} {within ? '≤' : '>'} {num}</p>
      <p style={MUTED}>{within ? `Still within the limit, so i = ${i} is tested.` : 'Past the limit, so the scan stops.'}</p>
    </div>
    {within && <div style={{ ...CARD, marginTop: 10 }}>
      <span style={MUTED}>Remainder check</span>
      <p style={{ margin: '4px 0', fontFamily: 'monospace' }}>{num} mod {i} = {num % i}</p>
      <p style={MUTED}>{divides ? `${i} divides ${num}.` : `${i} does not divide ${num}.`}</p>
    </div>}
  </>
}

// Pair: the divisor found, its partner num / i, and whether the partner is a second divisor or the square root.
function PairView({ run, frame }) {
  const num = run.input
  const i = frame.i
  const j = frame.j
  const hasPartner = j !== null && j !== undefined
  const same = hasPartner && j === i
  return <>
    <NumberCard num={num} />
    <div style={{ ...CARD, marginTop: 10 }}>
      <span style={MUTED}>Divisor pair</span>
      <p style={{ margin: '4px 0', fontFamily: 'monospace' }}>
        {i} × {hasPartner ? j : num / i} = {num}
      </p>
      {hasPartner
        ? <p style={MUTED}>{same ? `Partner ${j} equals ${i}, the square root, so it is counted once.` : `Partner ${j} differs from ${i}, so it is added too.`}</p>
        : <p style={MUTED}>{i} is a proper divisor and joins the sum.</p>}
    </div>
    <div style={{ ...CARD, marginTop: 10 }}>
      <span style={MUTED}>Proper divisors found</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
        {frame.divisors.map((div, index) => <span key={`${index}-${div}`} style={index === frame.divisors.length - 1 ? HOT_CHIP : CHIP}>{div}</span>)}
      </div>
      <p style={{ ...MUTED, marginTop: 6 }}>Sum = {frame.total}</p>
    </div>
  </>
}

// Small input: num below 2 has no proper divisors.
function SmallView({ run, frame }) {
  return <>
    <NumberCard num={run.input} />
    <div style={{ ...CARD, marginTop: 10 }}>
      <span style={MUTED}>Compare</span>
      <p style={{ margin: '4px 0', fontFamily: 'monospace' }}>{run.input} &lt; 2</p>
      <p style={MUTED}>{frame.compare?.verdict ?? 'Too small to have proper divisors.'}</p>
    </div>
  </>
}

// Decide: the final sum against num, with the verdict.
function DecideView({ run, frame }) {
  const num = run.input
  const total = frame.total
  const isPerfect = frame.isPerfect === true
  return <>
    <NumberCard num={num} />
    <div style={{ ...CARD, marginTop: 10 }}>
      <span style={MUTED}>Sum of proper divisors</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
        {frame.divisors.map((div, index) => <span key={`${index}-${div}`} style={CHIP}>{div}</span>)}
      </div>
      <p style={{ margin: '6px 0 0', fontFamily: 'monospace' }}>= <strong>{total}</strong> compared with {num}</p>
    </div>
    {frame.isPerfect !== null && frame.isPerfect !== undefined && <div style={{
      marginTop: 10, padding: 10, borderRadius: 6, textAlign: 'center', fontWeight: 700,
      background: isPerfect ? '#dcfce7' : '#fee2e2', color: isPerfect ? '#047857' : '#991b1b',
    }}>{isPerfect ? 'PERFECT NUMBER' : 'NOT A PERFECT NUMBER'}</div>}
  </>
}

// The scene's picture. When the story passes a frame, the picture shows that frame; otherwise it shows
// the last frame that the scene replays, so the summary still matches the run.
export default function LearningScenes({ scene, run, frame }) {
  const id = scene.id
  if (!run) return null
  const text = SCENE_TEXT[id]
  const filter = FILTERS[id]
  const frames = filter ? run.frames.filter(filter) : []
  const current = frame ?? frames[frames.length - 1]

  let body = null
  if (id === 'pn-input') body = <NumberCard num={run.input} />
  else if (current && id === 'pn-small') body = <SmallView run={run} frame={current} />
  else if (current && id === 'pn-scan') body = <ScanView run={run} frame={current} />
  else if (current && id === 'pn-pair') body = <PairView run={run} frame={current} />
  else if (current && id === 'pn-decide') body = <DecideView run={run} frame={current} />

  return <section aria-label={TITLES[id] ?? id} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    {text && <p>{text}</p>}
    {body}
  </section>
}
