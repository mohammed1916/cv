// Guided-story scenes for Problem 483. Each picture is drawn from one trace frame (the beat's frame),
// so the visual matches the pseudocode line the story is currently on.
// The sample inputs are the author's own; no statement text or examples are copied here.

const fieldStyle = { display: 'flex', flexDirection: 'column', padding: '6px 8px', border: '1px solid var(--border)', borderRadius: 6, minWidth: 0 }
const monoStyle = { fontFamily: 'monospace', fontWeight: 700, overflowWrap: 'anywhere' }
const digitStyle = isOne => ({
  padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 4, fontFamily: 'monospace', fontWeight: 700,
  ...(isOne ? { borderColor: '#10b981', background: '#ecfdf5', color: '#047857' } : {}),
})

// Scene ids and the frames each one shows. Frames are matched by phase and pseudocode line.
export const SCENES = [
  { id: 'start', title: 'Start with the fallback', description: 'The answer is never larger than n - 1, because that base always writes n as 1 and 1.' },
  { id: 'digit-count', title: 'Pick a digit count', description: 'More digits force a smaller base, so the largest digit count is tried first.' },
  { id: 'search-range', title: 'Search range for the base', description: 'For a digit count, the candidate bases lie between 2 and n - 1, and the range shrinks by halves.' },
  { id: 'probe', title: 'Probe the middle base', description: 'Evaluate the all-ones sum at the middle base and compare it with n.' },
  { id: 'narrow', title: 'Narrow the range', description: 'A sum below n raises the lower bound; a sum above n lowers the upper bound.' },
  { id: 'found', title: 'Found a good base', description: 'When the sum equals n, the probe base is the answer for this digit count.' },
  { id: 'fallback', title: 'Use the fallback', description: 'If no longer all-ones form fits, the two-digit form with base n - 1 is returned.' },
]

const SCENE_FILTERS = {
  start: frame => frame.phase === 'init',
  'digit-count': frame => frame.phase === 'digits' && frame.activeLine === 2,
  'search-range': frame => frame.phase === 'digits' && (frame.activeLine === 3 || frame.activeLine === 4),
  probe: frame => frame.phase === 'probe',
  narrow: frame => frame.phase === 'lower' || frame.phase === 'upper',
  found: frame => frame.phase === 'found',
  fallback: frame => frame.phase === 'fallback',
}

// Digits of n in base k, most significant first. Used only for display, so BigInt keeps it exact.
function digitsIn(nText, base) {
  const n = BigInt(nText)
  const b = BigInt(base)
  const out = []
  let rest = n
  while (rest > 0n) {
    out.unshift((rest % b).toString())
    rest /= b
  }
  return out
}

// Terms 1, k, k^2, ..., k^(m-1) of the all-ones sum. Long lists are shortened with an ellipsis.
function termsOf(base, m) {
  const b = BigInt(base)
  const terms = []
  let power = 1n
  for (let i = 0; i < m; i++) {
    terms.push(power)
    power *= b
  }
  return terms
}

function Terms({ frame }) {
  const terms = termsOf(frame.mid, frame.m)
  const shown = terms.length > 5 ? [...terms.slice(0, 3), null, terms[terms.length - 1]] : terms
  return <div aria-label="All-ones sum terms" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
    {shown.map((term, index) => term === null
      ? <span key={`gap-${index}`}>…</span>
      : <span key={index} style={{ ...monoStyle, padding: '2px 6px', border: '1px solid var(--border)', borderRadius: 4 }}>
        {index === 0 ? '1' : `${frame.mid}^${terms.indexOf(term)}`}
      </span>)}
    <span>= {frame.total}</span>
  </div>
}

// The candidate range drawn as a bar, with the probe marked where it falls.
function RangeBar({ lo, hi, mid }) {
  const low = BigInt(lo)
  const high = BigInt(hi)
  const span = high - low
  const percent = value => {
    if (span <= 0n) return 50
    return Number((BigInt(value) - low) * 1000n / span) / 10
  }
  return <div aria-label="Candidate bases" style={{ position: 'relative', height: 22, border: '1px solid var(--border)', borderRadius: 4, background: 'var(--surface)' }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, background: 'var(--primary)', opacity: 0.2 }} />
    {mid != null && <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${percent(mid)}%`, width: 3, background: 'var(--primary)' }} />}
  </div>
}

// Shows the frame's values in the same order as the pseudocode line.
function FrameBody({ frame, n }) {
  if (!frame) return <p><em>No probe has been made yet in this run.</em></p>
  const { phase, m, lo, hi, mid, total, digits, verdict, result } = frame
  const isStart = phase === 'init'
  if (isStart) {
    return <p>Fallback base: <output style={monoStyle}>{(BigInt(n) - 1n).toString()}</output></p>
  }
  if (phase === 'fallback') {
    return <p>No longer all-ones form fits. Result: <output style={monoStyle}>{result}</output></p>
  }
  if (phase === 'digits' && lo == null) {
    return <div aria-label="Digit count">
      <p>Digit count <output style={monoStyle}>m = {m}</output> is tried first.</p>
    </div>
  }
  if (phase === 'digits') {
    return <div aria-label="Base range">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 6 }}>
        <div style={fieldStyle}><b style={{ fontSize: 11 }}>lower bound</b><span style={monoStyle}>{lo}</span></div>
        <div style={fieldStyle}><b style={{ fontSize: 11 }}>upper bound</b><span style={monoStyle}>{hi}</span></div>
      </div>
      <RangeBar lo={lo} hi={hi} />
      {Number(lo) > Number(hi) && <p>The range is empty, so no base has {m} ones.</p>}
    </div>
  }
  if (phase === 'found') {
    return <div aria-label="Found base">
      <p>Base <output style={monoStyle}>{result}</output> writes n as {m} ones.</p>
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
        {(digits ?? []).map((digit, index) => <span key={index} style={digitStyle(digit === '1')}>{digit}</span>)}
      </div>
    </div>
  }
  // probe, lower and upper frames carry the probe base and its sum.
  return <div aria-label="Probe">
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 6 }}>
      <div style={fieldStyle}><b style={{ fontSize: 11 }}>lower</b><span style={monoStyle}>{lo}</span></div>
      <div style={fieldStyle}><b style={{ fontSize: 11 }}>probe</b><span style={monoStyle}>{mid}</span></div>
      <div style={fieldStyle}><b style={{ fontSize: 11 }}>upper</b><span style={monoStyle}>{hi}</span></div>
    </div>
    <RangeBar lo={lo} hi={hi} mid={mid} />
    {total != null && <>
      <Terms frame={frame} />
      <p>Compared with n = {n}: <output style={monoStyle}>{total} {verdict === 'equal' ? '=' : verdict === 'less' ? '<' : '>'} {n}</output></p>
    </>}
    {digits && <div aria-label="n in the probe base" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 6 }}>
      <span style={{ fontSize: 12 }}>n in base {mid}:</span>
      {digits.map((digit, index) => <span key={index} style={digitStyle(digit === '1')}>{digit}</span>)}
    </div>}
  </div>
}

// Default scene: one frame, one picture. The story passes the beat for the current step.
export default function SmallestGoodBaseLearningScene({ scene, beat, run }) {
  const frame = beat?.frame ?? null
  const n = run?.input ?? ''
  const info = SCENES.find(item => item.id === scene?.id)
  return <section aria-label={info?.title ?? 'Scene'} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <h4 style={{ margin: 0, fontSize: 13 }}>{info?.title}</h4>
    <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>{info?.description}</p>
    <FrameBody frame={frame} n={n} />
    {frame?.why && <p style={{ margin: 0, fontSize: 12 }}>{frame.why}</p>}
  </section>
}

// Beats for one scene: one beat per matching frame, so each frame gets its own picture and narration.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const info = SCENES.find(item => item.id === scene?.id)
  if (!info) return []
  const filter = SCENE_FILTERS[scene.id]
  const frames = filter ? run.frames.filter(filter) : []
  if (!frames.length) return [{ title: info.title, narration: info.description }]
  return frames.map(frame => ({ title: info.title, narration: frame.why, frame }))
}
