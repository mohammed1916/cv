// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each implementation scene shows one trace phase, so each beat matches one pseudocode operation.

const IMPLEMENTATION_PHASES = {
  'impl-init': 'init',
  'impl-start': 'start',
  'impl-base': 'base',
  'impl-memo': 'memo',
  'impl-split': 'split',
  'impl-repeat': 'repeat',
  'impl-store': 'store',
  'impl-done': 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-init': 'Create the empty memo and begin with the whole string.',
  'impl-start': 'Keep the unchanged piece as the best encoding, then try every split and repeat.',
  'impl-base': 'Short pieces of four letters or fewer are returned unchanged.',
  'impl-memo': 'A solved piece is found in the memo and its stored encoding is reused.',
  'impl-split': 'Cut the piece in two, encode each half, and keep the join only if it is shorter.',
  'impl-repeat': 'Check whether the piece is a whole number of copies of a shorter block.',
  'impl-store': 'The best encoding for this piece is saved in the memo.',
  'impl-done': 'The whole string has its stored encoding, which is returned.',
}

const SCENE_TEXT = {
  'input-output': 'The input is one string of lowercase letters. The output is its shortest encoding, where k[block] stands for k copies of block.',
  'expected-answer': 'The answer for the current input is the shortest encoding found by the search below.',
}

export const IMPLEMENTATION_FILTERS = Object.fromEntries(
  Object.entries(IMPLEMENTATION_PHASES).map(([id, phase]) => [id, frame => frame.phase === phase]),
)

const CHAR_STYLE = {
  base: { minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  outside: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.5 },
  inside: { background: '#fef08a', color: '#854d0e', fontWeight: 700 },
  block: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// The input with the current piece s[i..j) shaded. A marker shows where the split falls, if there is one.
function StringBar({ letters, i, j, cut = null, block = 0 }) {
  return <div aria-label={`String with s[${i}..${j}) shaded`} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '8px 0', alignItems: 'flex-end' }}>
    {[...letters].map((letter, index) => {
      const inside = index >= i && index < j
      const style = block > 0 && index >= i && index < i + block ? CHAR_STYLE.block : inside ? CHAR_STYLE.inside : CHAR_STYLE.outside
      return <span key={index} style={{ display: 'inline-flex', alignItems: 'center' }}>
        {cut === index && <span aria-label="Split point" style={{ width: 2, height: 36, background: 'var(--primary)', margin: '0 2px' }} />}
        <span style={{ ...CHAR_STYLE.base, ...style }}>
          <span>{letter}</span>
          <small style={{ fontSize: '0.7em', fontWeight: 400 }}>{index}</small>
        </span>
      </span>
    })}
    {cut === letters.length && <span aria-label="Split point" style={{ width: 2, height: 36, background: 'var(--primary)', margin: '0 2px' }} />}
  </div>
}

// The memo of solved pieces, as the trace stored them up to this frame.
function MemoTable({ memo }) {
  if (!memo?.length) return <p><em>The memo is empty.</em></p>
  return <div aria-label="Memo" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '6px 0' }}>
    {memo.map(entry => <span key={`${entry.i}-${entry.j}`} style={{ padding: '3px 6px', border: '1px solid #a78bfa', borderRadius: 4, fontFamily: 'monospace', fontSize: 12, background: '#f5f3ff', color: '#0f172a' }}>
      s[{entry.i}..{entry.j}) = {entry.text}
    </span>)}
  </div>
}

// Best so far, and the candidate with its length and whether it was kept.
function Comparison({ frame }) {
  if (!frame.best && frame.candidate == null) return null
  return <div aria-label="Best and candidate" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', fontSize: 13, margin: '6px 0' }}>
    <span>Best so far: <code>{frame.best ?? '-'}</code> ({frame.best ? frame.best.length : 0} letters)</span>
    {frame.candidate != null && <span>Candidate: <code style={frame.kept ? { border: '2px solid #22c55e', background: '#dcfce7', color: '#0f172a', padding: '0 4px', borderRadius: 4 } : undefined}>{frame.candidate}</code> ({frame.candidate.length} letters{frame.kept ? ', kept' : ''})</span>}
    {frame.compare && <span>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label.toLowerCase()} {frame.compare.right.value}. {frame.compare.verdict}</span>}
  </div>
}

// For a period p, each block-sized chunk of the piece is shown and compared with the first block.
function RepeatChunks({ letters, frame }) {
  const { i, j, k: period } = frame
  const block = letters.slice(i, i + period)
  const chunks = []
  for (let start = i; start < j; start += period) chunks.push(letters.slice(start, Math.min(j, start + period)))
  return <div aria-label={`Chunks of length ${period}`} style={{ display: 'flex', flexDirection: 'column', gap: 4, margin: '6px 0', fontFamily: 'monospace' }}>
    {chunks.map((chunk, index) => {
      const same = chunk === block && chunk.length === period
      return <div key={index} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13 }}>
        <span>chunk {index + 1}:</span>
        <code>{chunk}</code>
        <span>{same ? 'matches the block' : 'does not match the block'}</span>
      </div>
    })}
  </div>
}

// Shows the whole input, the piece, and the memo. Reads only the frame it is given.
function PieceView({ run, frame }) {
  const letters = run.input
  const showChunks = frame.phase === 'repeat' && frame.k != null
  return <>
    <StringBar letters={letters} i={frame.i} j={frame.j} cut={frame.phase === 'split' ? frame.k : null} block={showChunks ? frame.k : 0} />
    {showChunks && <RepeatChunks letters={letters} frame={frame} />}
    <Comparison frame={frame} />
    <h4 style={{ margin: '8px 0 4px', fontSize: 12 }}>Memo</h4>
    <MemoTable memo={frame.memo} />
  </>
}

// Stands in for a phase that never runs for the current input.
function NotRun() {
  return <p>This step does not run for the current input.</p>
}

// Input and output for the current run.
function Outcome({ run }) {
  return <>
    <StringBar letters={run.input} i={0} j={run.input.length} />
    <p>Result for the current input: <output>{run.result}</output> ({run.result.length} letters)</p>
  </>
}

// Each beat is one trace frame of the matching phase, so its narration is that frame's message.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <NotRun />
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <PieceView run={run} frame={frame} />
    </li>)}</ol>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? IMPLEMENTATION_TEXT[id] ?? ''}</p>
}
