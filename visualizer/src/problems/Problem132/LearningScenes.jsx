// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Frame phases come from algorithm.js: init, loop (centre and wing moves), check (s[l] vs s[r]), dp (cut update), done.

const SCENE_TEXT = {
  'input-output': 'The input is an object with one field s, a string of up to 40 lowercase letters. The output is the fewest cuts that split s into pieces that are all palindromes. A string that is already a palindrome needs no cuts.',
  'init-dp': 'Start with the worst case. dp[i] is the fewest cuts for the prefix ending at index i, and cutting after every letter always works, so dp[i] = i to begin with.',
  'centre-scan': 'Every palindrome has a centre. Odd palindromes are centred on one letter, and even palindromes sit on the seam between two letters. Each centre is expanded outward in turn.',
  'expand-check': 'The two pointers l and r move outward from the centre. While s[l] and s[r] are equal, the span between them is a palindrome. The first mismatch ends that centre.',
  'dp-update': 'When s[l..r] is a palindrome, the prefix ending at r can be cut once after the prefix ending at l - 1. If l is 0, the whole prefix is a palindrome and needs no cut. The smaller value is kept.',
  'result': 'After every centre is expanded, dp[n - 1] holds the fewest cuts for the whole string. That is the answer.',
}

// Which trace frames each scene shows. Each frame becomes one narrated step.
const FRAME_FILTERS = {
  'init-dp': frame => frame.phase === 'init',
  'centre-scan': frame => frame.phase === 'loop',
  'expand-check': frame => frame.phase === 'check',
  'dp-update': frame => frame.phase === 'dp',
  'result': frame => frame.phase === 'done',
}

const CELL = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  hot: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  span: { background: 'var(--surface-alt, var(--surface))', color: 'var(--text)', borderColor: 'var(--primary)', fontWeight: 700 },
}

// The string with its indexes. The centre, the pointers and the matching span are marked when the frame has them.
function StringStrip({ s, mid = null, l = null, r = null, span = null }) {
  const inSpan = index => span && index >= span[0] && index <= span[1]
  return <div aria-label={`String ${s}`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...s].map((letter, index) => {
      const state = index === mid || index === l || index === r ? 'hot' : inSpan(index) ? 'span' : 'plain'
      const tags = [index === l ? 'l' : null, index === r ? 'r' : null, index === mid ? 'mid' : null].filter(Boolean).join(' ')
      return <span key={index} style={{ ...CELL.base, ...CELL[state] }}>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
        <span>{letter}</span>
        <small style={{ fontSize: '0.7em', minHeight: '1em' }}>{tags}</small>
      </span>
    })}
  </div>
}

// The dp array. The cell being updated is highlighted, and its before and after values are shown.
function DpRow({ dp, updatedIndex = null }) {
  return <div aria-label="dp array" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {dp.map((value, index) => <span key={index} style={{ ...CELL.base, ...(index === updatedIndex ? CELL.hot : CELL.plain) }}>
      <small style={{ fontSize: '0.7em' }}>dp[{index}]</small>
      <span>{value}</span>
    </span>)}
  </div>
}

function Verdict({ frame }) {
  if (frame.compare) {
    const { left, right, op, verdict } = frame.compare
    return <figure aria-label="Comparison" style={{ margin: '8px 0' }}>
      <p style={{ fontFamily: 'monospace' }}>{left.label} = {String(left.value)} {op} {right.label} = {String(right.value)}</p>
      <figcaption>{verdict}</figcaption>
    </figure>
  }
  return null
}

// Shows one frame of the run. The frame comes from props when the workspace supplies one, otherwise the first matching frame.
function FrameScene({ scene, run, frame: given, children }) {
  const frames = (run?.frames ?? []).filter(FRAME_FILTERS[scene.id])
  const frame = given ?? frames[0]
  return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    {frame ? children(frame) : <p><em>This input has no step for this scene.</em></p>}
  </>
}

function InputOutput({ run }) {
  return <>
    <p>{SCENE_TEXT['input-output']}</p>
    {run?.s ? <StringStrip s={run.s} /> : null}
  </>
}

export default function LearningScenes({ scene, run, frame }) {
  if (scene.id === 'input-output') return <InputOutput run={run} />

  if (scene.id === 'init-dp') return <FrameScene scene={scene} run={run} frame={frame}>
    {f => <>
      <StringStrip s={f.s} />
      <DpRow dp={f.dp} />
    </>}
  </FrameScene>

  if (scene.id === 'centre-scan') return <FrameScene scene={scene} run={run} frame={frame}>
    {f => <>
      <StringStrip s={f.s} mid={f.mid} l={f.l} r={f.r} />
      <p>{f.expansionType === 'even' ? 'Even palindromes: the pointers start on the two letters beside the seam.' : f.expansionType === 'odd' ? 'Odd palindromes: both pointers start on the centre letter.' : 'The centre index moves to the next letter.'}</p>
    </>}
  </FrameScene>

  if (scene.id === 'expand-check') return <FrameScene scene={scene} run={run} frame={frame}>
    {f => <>
      <StringStrip s={f.s} l={f.l} r={f.r} span={f.palindromeSpan} />
      <Verdict frame={f} />
    </>}
  </FrameScene>

  if (scene.id === 'dp-update') return <FrameScene scene={scene} run={run} frame={frame}>
    {f => <>
      <StringStrip s={f.s} l={f.l} r={f.r} span={f.palindromeSpan} />
      <DpRow dp={f.dp} updatedIndex={f.updatedIndex} />
      <Verdict frame={f} />
    </>}
  </FrameScene>

  if (scene.id === 'result') return <FrameScene scene={scene} run={run} frame={frame}>
    {f => <>
      <DpRow dp={f.dp} updatedIndex={f.n - 1} />
      <p>Answer for the whole string: <strong>{f.minCuts}</strong> cuts.</p>
    </>}
  </FrameScene>

  return <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>
}

// One narrated step per matching frame. Text-only scenes get one step.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${SCENE_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
