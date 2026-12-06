// Guided-story scenes for Problem 158. Each scene shows one code step from the same run the walkthrough uses.
// The pictures read only fields the trace frames already carry: pos, cache, out, n, call, take, chunk.

// Scene id -> the trace phases that belong to that code step.
const SCENE_PHASES = {
  'call-start': ['start'],
  'cache-check': ['check'],
  'read4-pull': ['pull'],
  'copy-out': ['take'],
  'end-of-file': ['stop'],
  'return-result': ['done'],
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = SCENE_PHASES[scene.id]
  if (!phases) return []
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({ title: scene.title, narration: frame.why || frame.message, frame }))
}

const cellStyle = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 26, height: 28, padding: '0 4px',
  border: '1px solid var(--border)', borderRadius: 4, fontFamily: 'monospace', fontSize: 13, background: 'var(--surface)', color: 'var(--text)',
}
const highlight = {
  read: { background: 'var(--surface)', color: 'var(--text)' },
  unread: { color: 'var(--text-muted)', opacity: 0.7 },
  cache: { border: '2px solid #a855f7', background: '#f3e8ff', color: '#6b21a8', fontWeight: 700 },
  out: { border: '1px solid #22c55e', background: '#dcfce7', color: '#166534', fontWeight: 700 },
  take: { border: '2px solid #d97706', background: '#fde68a', color: '#0f172a', fontWeight: 700 },
}

function Cells({ label, items, kind, empty = 'empty' }) {
  if (!items.length) return <p><em>{empty}</em></p>
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '6px 0' }}>
    {[...items].map((ch, index) => <span key={index} style={{ ...cellStyle, ...highlight[kind(index)] }}>{ch}</span>)}
  </div>
}

// The file: characters left of the pointer were already pulled by read4.
function FileStrip({ file, pos }) {
  return <section aria-label="File">
    <p><strong>File</strong> (read4 moves the pointer forward only)</p>
    <Cells label="File characters" items={file} kind={i => (i < pos ? 'read' : 'unread')} empty="The file is empty." />
    <p>Pointer at {pos} of {file.length}.</p>
  </section>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!run) return <p>Run the input to see this step.</p>
  if (!frame) return <p>This step does not run for the current input.</p>
  const file = run.input.file
  const n = frame.n
  const out = frame.out
  const callLabel = frame.call >= 0 ? `Call ${frame.call + 1}: read(${n})` : 'No call yet'

  return <div>
    <FileStrip file={file} pos={frame.pos} />

    <section aria-label="Cache">
      <p><strong>Cache</strong> (leftovers waiting for the next request)</p>
      <Cells label="Cache characters" items={frame.cache} kind={() => 'cache'} empty="empty" />
    </section>

    <section aria-label="Current call">
      <p><strong>{callLabel}</strong></p>
      <Cells label="Output so far" items={out} kind={i => (scene.id === 'copy-out' && i >= out.length - frame.take ? 'take' : 'out')} empty="output empty" />
      {frame.chunk !== null && frame.phase === 'pull' && frame.chunk !== '' && <p>read4 returned <output>{frame.chunk}</output>.</p>}
      {frame.phase === 'pull' && frame.chunk === '' && <p>read4 returned nothing.</p>}
      {frame.phase === 'take' && <p>Copied {frame.take} character(s).</p>}
      {frame.compare && <p>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}. {frame.compare.verdict}</p>}
      <p>{out.length} of {n} characters for this call.</p>
    </section>

    <section aria-label="Returned results">
      <p><strong>Returned so far</strong></p>
      {frame.results.length === 0 ? <p><em>none yet</em></p>
        : frame.results.map((text, index) => <p key={index}>call {index + 1}: <output>{text === '' ? '(empty)' : text}</output></p>)}
    </section>
  </div>
}
