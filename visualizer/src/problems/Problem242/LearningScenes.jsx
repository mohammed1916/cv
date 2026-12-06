// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each frame from algorithm.js carries s, t, count, idx, which, letter, result, why and compare.

const SCENE_TEXT = {
  'input-output': 'The input is an object with two strings, s and t, each made of lowercase letters. The output is true when t is an anagram of s, and false otherwise. Two strings are anagrams when they hold the same letters with the same counts.',
  'check-length': 'Anagrams must use the same number of letters, so the lengths are compared first. Different lengths answer the question at once.',
  'count-s': 'Each letter of s adds one to its count. After this pass the map holds how many times each letter appears in s.',
  'count-t': 'Each letter of t subtracts one from its count. A count that stays at zero or above is fine, and the scan continues.',
  'negative-stop': 'If a count goes below zero, t uses that letter more often than s does. No rearrangement can fix this, so the function returns false and stops reading t.',
  result: 'When every letter of t has been matched, every count is zero and the strings are anagrams. The function returns true.',
}

const SCENE_PHASES = {
  'check-length': ['check_len'],
  'count-s': ['incr'],
  'count-t': ['decr'],
  'negative-stop': ['mismatch'],
  result: ['done'],
}

// Chooses the frames that belong to one scene. The shared walkthrough reads these beats in order.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'input-output') return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
  const phases = SCENE_PHASES[scene.id]
  if (!phases) return []
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  if (!frames.length) return [{ title: scene.title, narration: 'This step does not run for the current input.' }]
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
}

const CELL = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 26, height: 26,
  border: '1px solid var(--border)', borderRadius: 4, background: 'var(--surface)', color: 'var(--text)',
  fontFamily: 'monospace',
}

// Draws one string, with the letter just read highlighted.
function Word({ name, text, activeIndex, failed }) {
  return <div aria-label={`string ${name}`} style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '6px 0' }}>
    <span style={{ fontFamily: 'monospace', width: 14, color: 'var(--text-muted)' }}>{name}</span>
    <span style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
      {[...text].map((letter, index) => {
        const active = index === activeIndex
        return <span key={index} style={{
          ...CELL,
          ...(active ? { background: failed ? '#fca5a5' : '#fbbf24', borderColor: failed ? '#b91c1c' : '#b45309', fontWeight: 700, color: '#0f172a' } : {}),
        }}>{letter}</span>
      })}
      {text.length === 0 && <em>empty string</em>}
    </span>
  </div>
}

// Net count of every letter seen so far. Negative counts are red and the bar grows with the size of the count.
function CountTable({ count, activeLetter }) {
  const keys = Object.keys(count).sort()
  if (!keys.length) return <p><em>map is empty</em></p>
  const maxAbs = Math.max(1, ...keys.map(key => Math.abs(count[key])))
  return <div aria-label="Count map" style={{ margin: '8px 0' }}>
    {keys.map(key => {
      const value = count[key]
      const negative = value < 0
      const width = Math.round((Math.abs(value) / maxAbs) * 100)
      return <div key={key} style={{
        display: 'grid', gridTemplateColumns: '40px 1fr 36px', gap: 8, alignItems: 'center', fontFamily: 'monospace', fontSize: 12,
        padding: '2px 4px', borderRadius: 4, background: key === activeLetter ? '#fef3c7' : 'transparent',
        color: key === activeLetter ? '#0f172a' : 'var(--text)',
      }}>
        <span>'{key}'</span>
        <span style={{ height: 10, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 3, overflow: 'hidden' }}>
          <span style={{ display: 'block', height: '100%', width: `${width}%`, background: negative ? '#dc2626' : '#22c55e' }} />
        </span>
        <span style={{ textAlign: 'right', color: negative ? '#b91c1c' : undefined, fontWeight: negative ? 700 : 400 }}>{value}</span>
      </div>
    })}
  </div>
}

// The length comparison, written out with the two numbers.
function LengthCompare({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">{compare.left.label} = {compare.left.value}, {compare.right.label} = {compare.right.value}. {compare.verdict}</p>
}

function Status({ result }) {
  const text = result === null || result === undefined ? 'Still checking' : result ? 'Result: true (anagrams)' : 'Result: false'
  const ok = result === true
  const fail = result === false
  return <p role="status" style={{
    margin: '8px 0 0', padding: '8px 10px', borderRadius: 6, fontWeight: 600, fontSize: 13,
    background: ok ? '#dcfce7' : fail ? '#fee2e2' : 'var(--surface)', color: ok ? '#166534' : fail ? '#991b1b' : 'var(--text)',
  }}>{text}</p>
}

// Shows the input once, then the strings with every frame of the scene in order.
export default function LearningScenes({ scene, run }) {
  if (!run) return null
  const id = scene.id

  if (id === 'input-output') {
    return <section aria-label="Input and output">
      <Word name="s" text={run.input.s} activeIndex={-1} />
      <Word name="t" text={run.input.t} activeIndex={-1} />
      <Status result={run.result} />
    </section>
  }

  const phases = SCENE_PHASES[id]
  const frames = phases ? run.frames.filter(frame => phases.includes(frame.phase)) : []
  if (!frames.length) return <p>This step does not run for the current input.</p>

  return <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
    {frames.map((frame, index) => {
      const failed = frame.result === false
      return <li key={index} style={{ margin: '0 0 12px' }}>
        <p style={{ margin: '0 0 4px' }}>{frame.message}</p>
        {id === 'check-length' && <>
          <Word name="s" text={frame.s} activeIndex={-1} />
          <Word name="t" text={frame.t} activeIndex={-1} />
          <LengthCompare compare={frame.compare} />
        </>}
        {id !== 'check-length' && <>
          <Word name="s" text={frame.s} activeIndex={frame.which === 's' ? frame.idx : -1} failed={failed} />
          <Word name="t" text={frame.t} activeIndex={frame.which === 't' ? frame.idx : -1} failed={failed} />
          <CountTable count={frame.count} activeLetter={frame.letter} />
          <LengthCompare compare={frame.compare} />
        </>}
        {frame.result !== null && frame.result !== undefined && <Status result={frame.result} />}
      </li>
    })}
  </ol>
}
