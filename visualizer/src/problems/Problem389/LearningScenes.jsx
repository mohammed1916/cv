// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene is one phase of the trace (start, XOR of s, XOR of t, complete). Each trace frame in
// that phase becomes one beat, so the picture always matches the code line that produced it.

const ALPHABET = 'abcdefghijklmnopqrstuvwxyz'

const PHASE_TEXT = {
  init: 'First the accumulator is set to 0. XOR with 0 changes nothing, so it is a safe starting value.',
  xor_s: 'This loop XORs every character of s into the accumulator. Each letter is a code, and XORing the same code twice removes it.',
  xor_t: 'This loop XORs every character of t into the same accumulator. A letter that also appeared in s now cancels its earlier copy.',
  complete: 'The loop is finished. The accumulator holds the code of the one letter that had no partner.',
}

const SCENE_PHASES = new Set(Object.keys(PHASE_TEXT))

// The guided story asks for beats for a scene. A scene is one phase; its beats are the frames in that phase.
export function getLearningSteps({ scene, run }) {
  if (!run || !SCENE_PHASES.has(scene.id)) return []
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return []
  return frames.map(frame => ({
    title: scene.title,
    narration: `${PHASE_TEXT[scene.id]} ${frame.why}`,
    frame,
  }))
}

const base = {
  fontFamily: 'monospace',
  borderRadius: 6,
  border: '1px solid var(--border)',
  textAlign: 'center',
}

// The two strings. The character being XORed now is highlighted in its own colour, and the
// characters already used are shown dimmed so the progress through each string is visible.
function StringRow({ label, text, activeIndex, activeStyle }) {
  return <div aria-label={`String ${label}`} style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', margin: '6px 0' }}>
    <strong style={{ width: 18 }}>{label}</strong>
    {[...text].map((ch, index) => {
      const active = index === activeIndex
      return <span key={index} style={{
        ...base,
        minWidth: 28,
        padding: '4px 6px',
        background: active ? activeStyle.background : 'var(--surface)',
        color: active ? activeStyle.color : 'var(--text)',
        fontWeight: active ? 700 : 400,
        opacity: activeIndex >= 0 && index < activeIndex ? 0.45 : 1,
      }}>{ch}</span>
    })}
  </div>
}

// The accumulator in decimal and binary. Every bit that is set comes from a letter that is still unmatched.
function Accumulator({ result, letter, code }) {
  const bits = result.toString(2).padStart(8, '0')
  return <div aria-label="Accumulator" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: '0.9em', padding: 8, borderRadius: 6, background: 'var(--surface)', margin: '6px 0' }}>
    <span>result = <b>{result}</b></span>
    <span>binary <code>{bits}</code></span>
    {letter && <span>XOR with '{letter}' ({code})</span>}
  </div>
}

// The alphabet with letters whose count so far is odd highlighted. Only those letters still contribute to the result.
function OddLetters({ odd }) {
  const set = new Set(odd)
  return <figure aria-label="Letters with an odd count" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
      {[...ALPHABET].map(letter => {
        const hot = set.has(letter)
        return <span key={letter} style={{
          ...base,
          width: 26,
          padding: '3px 0',
          fontWeight: hot ? 700 : 400,
          background: hot ? '#fbbf24' : 'var(--surface)',
          color: hot ? '#111827' : 'var(--text-muted, var(--text))',
        }}>{letter}</span>
      })}
    </div>
    <figcaption>{set.size} letter(s) still have an odd count. Even counts cancel to nothing.</figcaption>
  </figure>
}

function FrameView({ run, frame }) {
  const activeS = frame.phase === 'xor_s' ? frame.sIndex : -1
  const activeT = frame.phase === 'xor_t' ? frame.tIndex : -1
  return <div>
    <StringRow label="s" text={run.input.s} activeIndex={activeS} activeStyle={{ background: '#dbeafe', color: '#0f172a' }} />
    <StringRow label="t" text={run.input.t} activeIndex={activeT} activeStyle={{ background: '#dcfce7', color: '#0f172a' }} />
    <Accumulator result={frame.result} letter={frame.letter} code={frame.code} />
    <OddLetters odd={frame.odd} />
  </div>
}

function Beat({ frame, run }) {
  return <div>
    <p>{frame.message}</p>
    <FrameView run={run} frame={frame} />
  </div>
}

export default function LearningScenes({ scene, run }) {
  if (!run || !SCENE_PHASES.has(scene.id)) return <p>{PHASE_TEXT[scene.id] ?? scene.title}</p>
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const last = frames[frames.length - 1]
  if (scene.id === 'complete') {
    return <div>
      <p>{PHASE_TEXT.complete}</p>
      <Beat frame={last} run={run} />
      <p>The answer is <b>'{run.result}'</b>.</p>
    </div>
  }
  return <ol>
    {frames.map((frame, index) => <li key={index}><Beat frame={frame} run={run} /></li>)}
  </ol>
}
