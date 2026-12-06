// Scenes for the guided story of Problem 395. Every picture is drawn from one trace frame of the same run.
// The frame fields used are: text (current piece), k, counts, bad (rare letter), best, callStack, compare, why.

const FILTERS = {
  'len-check': frame => frame.phase === 'check',
  'count-letters': frame => frame.phase === 'count',
  'rare-split': frame => frame.phase === 'split',
  'recurse-piece': frame => frame.phase === 'recurse',
  'merge-best': frame => frame.phase === 'merge',
  'valid-or-short': frame => frame.phase === 'valid' || frame.phase === 'short',
  'returned': frame => frame.phase === 'returned' || frame.phase === 'done',
}

const TITLES = {
  'len-check': 'Compare the length with k',
  'count-letters': 'Count each letter',
  'rare-split': 'Split at a rare letter',
  'recurse-piece': 'Recurse on each piece',
  'merge-best': 'Keep the best length',
  'valid-or-short': 'Stop on this piece',
  'returned': 'Return the answer',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FILTERS[scene.id]
  if (!filter) return []
  return run.frames.filter(filter).map(frame => ({ title: TITLES[scene.id] ?? scene.title, narration: frame.why, frame }))
}

const CELL = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 26, height: 26, padding: '0 4px',
  borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', fontWeight: 700,
  background: 'var(--surface)', color: 'var(--text)',
}
const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)' }
const WALL = { background: '#fecaca', color: '#0f172a', border: '2px solid #ef4444' }

function Letters({ label, text, bad }) {
  if (!text) return <p><em>empty piece</em></p>
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 3, margin: '8px 0' }}>
    {[...text].map((ch, index) => <span key={index} style={{ ...CELL, ...(ch === bad ? WALL : null) }}>{ch}</span>)}
  </div>
}

// The piece cut at each wall: the rare letter becomes a red wall between the pieces.
function Pieces({ text, bad }) {
  const parts = text.split(bad)
  return <div aria-label="Pieces after the split" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4, margin: '8px 0' }}>
    {parts.map((part, index) => <span key={index} style={{ display: 'contents' }}>
      {index > 0 && <span style={{ ...CELL, ...WALL }}>{bad}</span>}
      <span style={{ ...CELL, ...HOT, minWidth: 0 }}>{part === '' ? 'empty' : part}</span>
    </span>)}
  </div>
}

// One bar per letter. The dashed mark is k: a bar that stops short of it is below k.
function CountBars({ counts, k }) {
  const top = Math.max(k, ...counts.map(entry => entry.n))
  return <div aria-label="Letter counts" style={{ display: 'grid', gap: 6, margin: '8px 0' }}>
    {counts.map(({ ch, n }) => <div key={ch} style={{ display: 'grid', gridTemplateColumns: '28px 1fr 110px', gap: 6, alignItems: 'center', fontSize: 12 }}>
      <strong style={{ fontFamily: 'monospace' }}>{ch}</strong>
      <div style={{ position: 'relative', height: 14, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 4 }}>
        <div style={{ width: `${(n / top) * 100}%`, height: '100%', borderRadius: 4, background: n >= k ? '#22c55e' : '#ef4444' }} />
        <div style={{ position: 'absolute', top: -3, bottom: -3, left: `${(k / top) * 100}%`, borderLeft: '2px dashed var(--text)' }} />
      </div>
      <span>{n} {n >= k ? 'meets k' : `below k (${k})`}</span>
    </div>)}
    <small>The dashed line marks k = {k}.</small>
  </div>
}

function CallStack({ stack, best }) {
  return <div aria-label="Recursion stack" style={{ display: 'grid', gap: 4, margin: '8px 0' }}>
    {stack.map((entry, index) => <div key={index} style={{
      display: 'flex', justifyContent: 'space-between', gap: 8, padding: '4px 8px', borderRadius: 4, fontSize: 12,
      border: index === stack.length - 1 ? '2px solid var(--primary)' : '1px solid var(--border)',
    }}>
      <span>depth {entry.depth}</span><span style={{ fontFamily: 'monospace' }}>"{entry.text}"</span>
    </div>)}
    <p>Best so far: <output>{best}</output></p>
  </div>
}

function Compare({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label}: <output>{compare.left.value}</output> {compare.op} {compare.right.label}: <output>{compare.right.value}</output>. {compare.verdict}
  </p>
}

export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame ?? run?.frames.find(FILTERS[scene.id] ?? (() => false))
  if (!frame) return <p>This step does not run for the current input.</p>
  const k = frame.k
  const piece = frame.text
  return <div className="guided-learning__scene-body">
    <p>String <output>{run.input.s}</output>, k = <output>{k}</output>. Current piece <output>{piece === '' ? 'empty' : piece}</output> at depth {frame.depth}.</p>
    {scene.id === 'len-check' && <>
      <Letters label="Current piece" text={piece} />
      <Compare compare={frame.compare} />
    </>}
    {scene.id === 'count-letters' && <>
      <Letters label="Current piece" text={piece} />
      <CountBars counts={frame.counts} k={k} />
    </>}
    {scene.id === 'rare-split' && <>
      <Letters label="Current piece" text={piece} bad={frame.bad} />
      <Pieces text={piece} bad={frame.bad} />
      <Compare compare={frame.compare} />
    </>}
    {scene.id === 'recurse-piece' && <>
      <Letters label="Current piece" text={piece} bad={frame.bad} />
      <CallStack stack={frame.callStack} best={frame.best} />
    </>}
    {scene.id === 'merge-best' && <>
      <CallStack stack={frame.callStack} best={frame.best} />
      <Compare compare={frame.compare} />
    </>}
    {scene.id === 'valid-or-short' && <>
      <Letters label="Current piece" text={piece} />
      <Compare compare={frame.compare} />
      {frame.phase === 'short' && <p>The piece returns 0, so no substring here can be valid.</p>}
    </>}
    {scene.id === 'returned' && <>
      <CallStack stack={frame.callStack} best={frame.best} />
      <p>Answer for this input: <output>{frame.best}</output></p>
    </>}
    <p>{frame.message}</p>
  </div>
}
