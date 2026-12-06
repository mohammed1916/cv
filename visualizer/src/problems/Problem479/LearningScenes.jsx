// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Scene ids are the keys of SCENE_PHASES; each id shows one frame of the real search.

const SCENE_PHASES = {
  'factor-range': { title: 'Factor range', phases: ['init'] },
  'palindrome-build': { title: 'Build a palindrome', phases: ['candidate'], pick: 'first' },
  'divisor-sweep': { title: 'Sweep the divisors', phases: ['search'], pick: 'deciding' },
  'answer-found': { title: 'Largest palindrome', phases: ['found'] },
  'no-answer': { title: 'No palindrome', phases: ['done'] },
}

// The frame a scene shows. 'deciding' means the search frame of the last candidate tried before the run ends.
function frameFor(run, sceneId) {
  const config = SCENE_PHASES[sceneId]
  if (!config || !run?.frames) return null
  const frames = run.frames
  const matches = frames.filter(frame => config.phases.includes(frame.phase))
  if (!matches.length) return null
  if (config.pick === 'first') return matches[0]
  if (config.pick === 'deciding') {
    const endIndex = frames.findIndex(frame => frame.phase === 'found' || frame.phase === 'done')
    const before = frames.slice(0, endIndex === -1 ? frames.length : endIndex).filter(frame => frame.phase === 'search')
    return before[before.length - 1] ?? matches[matches.length - 1]
  }
  return matches[matches.length - 1]
}

// Returns the story steps for a scene: its title, narration and the frame it draws.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frame = frameFor(run, scene.id)
  if (!frame) return []
  const config = SCENE_PHASES[scene.id]
  return [{ title: scene.title || config.title, narration: frame.why, frame }]
}

const ROW = { display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }
const DIGIT = { width: 26, height: 28, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: 4, fontFamily: 'monospace', fontWeight: 700, fontSize: 14 }
const LEFT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', border: '2px solid var(--primary)' }
const RIGHT = { background: 'var(--surface)', color: 'var(--text)', border: '2px solid var(--primary)' }
const VALUE = { fontFamily: 'monospace', fontWeight: 700, fontSize: 15, margin: '4px 0' }

// Two bounds with a marker at the current divisor. The marker position is d between hi and lo.
function FactorRange({ frame }) {
  const lo = Number(frame.lo)
  const hi = Number(frame.hi)
  const d = frame.d === null ? null : Number(frame.d)
  const fraction = d !== null && hi > lo ? Math.min(1, Math.max(0, (d - lo) / (hi - lo))) : null
  return <figure aria-label="Factor range" style={{ margin: '8px 0' }}>
    <div style={{ ...ROW, display: 'grid', gridTemplateColumns: 'auto 1fr auto', fontFamily: 'monospace', fontSize: 11 }}>
      <span>{frame.lo}</span>
      <div style={{ position: 'relative', height: 10, borderRadius: 5, background: 'var(--surface2)', border: '1px solid var(--border)' }}>
        {fraction !== null && <i style={{ position: 'absolute', top: -4, left: `${fraction * 100}%`, width: 4, height: 16, marginLeft: -2, borderRadius: 2, background: '#f59e0b' }} />}
      </div>
      <span>{frame.hi}</span>
    </div>
    <figcaption>Both factors are {frame.n}-digit numbers, so they lie between {frame.lo} and {frame.hi}.</figcaption>
  </figure>
}

// The left half is mirrored to make the palindrome. Left digits are blue, mirrored digits purple.
function PalindromeBuild({ frame }) {
  const half = frame.h
  const mirrored = [...half].reverse().join('')
  return <section aria-label="Palindrome from left half">
    <div style={ROW}>
      {[...half].map((digit, i) => <b key={`l${i}`} style={{ ...DIGIT, ...LEFT }}>{digit}</b>)}
      {[...mirrored].map((digit, i) => <b key={`r${i}`} style={{ ...DIGIT, ...RIGHT }}>{digit}</b>)}
    </div>
    <p style={VALUE}>p = {frame.p}</p>
  </section>
}

// The divisor marker sits where the sweep stopped. Compares d × d with p, as the loop condition does.
function DivisorSweep({ frame }) {
  const d = frame.d
  const found = frame.factor !== null && frame.factor !== undefined
  return <section aria-label="Divisor sweep">
    <p style={VALUE}>p = {frame.p}</p>
    <p>Divisor d = {d}, after {frame.tries} tries. d × d = {(BigInt(d) * BigInt(d)).toString()} {found ? '≥' : '<'} p.</p>
    {found
      ? <p style={VALUE}>{frame.factor} × {frame.other} = {frame.p}</p>
      : <p>No divisor in range divides p, so the loop moves to the next left half.</p>}
  </section>
}

function Answer({ frame }) {
  return <section aria-label="Answer">
    {frame.factor && <p style={VALUE}>{frame.factor} × {frame.other} = {frame.result}</p>}
    <p>Result: <output>{frame.result}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const frame = frameFor(run, scene.id)
  if (!frame) return null
  if (scene.id === 'factor-range') return <FactorRange frame={frame} />
  if (scene.id === 'palindrome-build') return <PalindromeBuild frame={frame} />
  if (scene.id === 'divisor-sweep') return <DivisorSweep frame={frame} />
  return <Answer frame={frame} />
}
