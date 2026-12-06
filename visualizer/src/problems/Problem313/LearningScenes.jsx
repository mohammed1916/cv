// Guided-learning scenes for Problem 313. Each picture reads the frame it describes (sequence, pointers,
// candidates), so the visual matches the code line that produced it.

const SCENE_TEXT = {
  'input-output': 'The input gives n and a list of primes. The output is the n-th smallest product of those primes, where 1 counts as the first term.',
  'req-candidates': 'Each prime offers one candidate: the prime times the sequence value its pointer currently reads.',
  'intuition-smallest': 'The smallest candidate is the next term. Nothing smaller can appear later, because every later candidate is at least as large.',
  'intuition-advance': 'A prime whose candidate was just used must move its pointer, otherwise the same product would be added twice.',
  'impl-start': 'Lines 2 to 4 set up the sequence with 1, every pointer at 0, and each prime as its first candidate.',
  'impl-candidate': 'Lines 5 to 7 take the minimum candidate and append it to the sequence.',
  'impl-advance': 'Lines 8 to 11 check each prime. Each prime whose candidate equals the new term moves its pointer and gets a new candidate.',
  'impl-done': 'Line 12 returns the last element of the sequence, which is the n-th term.',
  'expected-answer': 'The answer for the current input is the last term of the sequence.',
}

// Which trace phase each scene draws. Scenes without a phase are plain text or the outcome.
const PHASE_OF = {
  'impl-start': 'init',
  'req-candidates': 'candidate',
  'intuition-smallest': 'candidate',
  'impl-candidate': 'candidate',
  'intuition-advance': 'advance',
  'impl-advance': 'advance',
  'impl-done': 'done',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'input-output' || scene.id === 'expected-answer') {
    return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
  }
  const phase = PHASE_OF[scene.id]
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
}

const CELL = {
  base: { fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', minWidth: 28, textAlign: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  fresh: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  answer: { background: '#bbf7d0', color: '#0f172a', fontWeight: 700 },
}

// The sequence so far. The newest term is highlighted while it is being chosen and advanced.
function Sequence({ frame }) {
  const choosing = frame.phase === 'candidate' || frame.phase === 'advance'
  return <div aria-label="Sequence so far" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '8px 0' }}>
    {frame.ugly.map((value, position) => {
      const isNew = choosing && position === frame.index
      const isAnswer = frame.phase === 'done' && position === frame.index
      const style = isNew || isAnswer ? { ...CELL.base, ...(isAnswer ? CELL.answer : CELL.fresh) } : { ...CELL.base, ...CELL.kept }
      return <span key={position} style={style}>{value}</span>
    })}
  </div>
}

// One row per prime: its pointer, the sequence value it reads, and its candidate.
function PrimeTable({ frame }) {
  return <table aria-label="Prime pointers" style={{ borderCollapse: 'collapse', width: '100%', fontSize: 13 }}>
    <thead><tr>
      {['prime', 'pointer', 'ugly[pointer]', 'candidate'].map(label => <th key={label} style={{ textAlign: 'right', padding: '3px 6px', borderBottom: '1px solid var(--border)' }}>{label}</th>)}
    </tr></thead>
    <tbody>{frame.primes.map((prime, p) => {
      const moved = frame.phase === 'advance' && frame.activePrime === p
      const tied = (frame.phase === 'candidate') && frame.next[p] === frame.value
      const rowStyle = moved ? { background: '#dbeafe', fontWeight: 700 } : tied ? { background: '#fef9c3' } : undefined
      return <tr key={prime} style={rowStyle}>
        <td style={{ textAlign: 'right', padding: '3px 6px' }}>{prime}</td>
        <td style={{ textAlign: 'right', padding: '3px 6px' }}>{frame.pointers[p]}</td>
        <td style={{ textAlign: 'right', padding: '3px 6px' }}>{frame.ugly[frame.pointers[p]]}</td>
        <td style={{ textAlign: 'right', padding: '3px 6px' }}>{frame.next[p]}</td>
      </tr>
    })}</tbody>
  </table>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <p>Input: n = <output>{run.input.n}</output>, primes = <output>{run.input.primes.join(', ')}</output>. Result: <output>{run.result}</output></p>}
  </>

  const phase = PHASE_OF[id]
  if (!phase) return <p>{SCENE_TEXT[id] ?? scene.title}</p>
  const frame = beat?.frame ?? run?.frames.find(f => f.phase === phase)
  if (!frame) return <p>This step does not run for the current input.</p>

  return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>{frame.why}</p>
    <Sequence frame={frame} />
    <PrimeTable frame={frame} />
    {frame.compare && <p>
      {frame.compare.left.label} is <output>{frame.compare.left.value}</output>, {frame.compare.right.label.toLowerCase()} is <output>{frame.compare.right.value}</output>. {frame.compare.verdict}
    </p>}
  </>
}
