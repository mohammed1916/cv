// Guided-story scenes for Problem 451. Each scene is one trace phase, and every picture reads only the frames of the same run.
// The frame carries the tally, the sorted order, the emitted blocks and the result, so the picture matches the code line it names.

const PHASE_SCENES = ['start', 'counting', 'counted', 'sorted', 'building', 'done']

// The pseudocode line each scene should highlight. 'counted' is the point where the loop over the string has finished,
// so it highlights the loop head (line 3) rather than the sort line that the frame's activeLine names.
const SCENE_CODE_LINE = { start: 2, counting: 4, counted: 3, sorted: 5, building: 8, done: 9 }

const CODE_LINES = [
  'FUNCTION frequencySort(s)',
  '  tally ← empty map from character to count',
  '  FOR EACH ch IN s',
  '    tally[ch] ← tally[ch] + 1, treating a missing count as 0',
  '  order ← tally entries sorted by count, descending',
  '  result ← empty string',
  '  FOR EACH (ch, count) IN order',
  '    result ← result + ch repeated count times',
  '  RETURN result',
]

const CHIP = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 26, padding: '3px 6px',
  border: '1px solid var(--border)', borderRadius: 6, fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)',
}
const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

// The input string, with characters already read shaded and the current one highlighted.
function InputRow({ text, read, current }) {
  return <div aria-label="Input characters" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...text].map((ch, i) => <span key={i} style={{
      ...CHIP,
      ...(i === current ? HOT : i < read ? { opacity: 0.7, borderColor: 'var(--primary)' } : {}),
    }}>{ch}</span>)}
  </div>
}

// One bar per distinct character. Bar length is the count relative to the largest count shown.
function Bars({ label, entries, current, empty }) {
  if (!entries.length) return <p><em>{empty}</em></p>
  const max = Math.max(...entries.map(([, n]) => n))
  return <div aria-label={label} style={{ display: 'grid', gap: 4, margin: '8px 0' }}>
    {entries.map(([ch, n]) => <div key={ch} style={{ display: 'grid', gridTemplateColumns: '28px 1fr 28px', alignItems: 'center', gap: 6 }}>
      <span style={{ ...CHIP, minWidth: 0, ...(ch === current ? HOT : {}) }}>{ch}</span>
      <span style={{ height: 12, borderRadius: 4, width: `${(n / max) * 100}%`, background: ch === current ? 'var(--primary)' : 'var(--border)' }} />
      <output style={{ fontFamily: 'monospace' }}>{n}</output>
    </div>)}
  </div>
}

// The blocks in descending count order. Emitted blocks are solid, the latest one is outlined, and the rest wait.
function Blocks({ order, emitted }) {
  if (order === null) return <p><em>Not ordered yet.</em></p>
  return <div aria-label="Ordered blocks" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {order.map(([ch, n], i) => <span key={ch} style={{
      ...CHIP,
      ...(i === emitted - 1 ? { ...HOT, outline: '2px solid var(--primary)' } : i < emitted ? { background: 'var(--surface-alt, var(--surface))', borderColor: 'var(--primary)' } : { opacity: 0.45 }),
    }}>{ch.repeat(n)}<small style={{ marginLeft: 4, fontSize: '0.7em' }}>{i < emitted ? 'emitted' : 'waiting'}</small></span>)}
  </div>
}

function CodeLines({ line }) {
  return <pre aria-label="Pseudocode" style={{ margin: '8px 0', fontSize: '0.85em', overflowX: 'auto' }}>
    {CODE_LINES.map((text, i) => <div key={i} style={i + 1 === line ? { ...HOT, padding: '0 4px', borderRadius: 4 } : undefined}>{text}</div>)}
  </pre>
}

function ResultLine({ result, length }) {
  return <p>Result so far: <output>{result === '' ? 'empty string' : result}</output>{length !== undefined && <> ({result.length} of {length} characters)</>}</p>
}

// Chooses the picture for the scene. The frame it is given supplies every value shown.
function Picture({ scene, run }) {
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const frame = frames[0]
  const text = run.input

  if (scene.id === 'start') return <>
    <InputRow text={text} read={0} current={-1} />
    <Bars label="Tally" entries={[]} empty="The tally is empty." />
  </>

  if (scene.id === 'counting') return <ol>{frames.map((f, i) => <li key={i}>
    <InputRow text={text} read={f.index} current={f.index - 1} />
    <Bars label="Tally" entries={f.tally} current={f.currentChar} empty="The tally is empty." />
    <ResultLine result={f.result} />
  </li>)}</ol>

  if (scene.id === 'counted') return <>
    <InputRow text={text} read={text.length} current={-1} />
    <Bars label="Tally" entries={frame.tally} empty="The tally is empty." />
    <p>{frame.tally.length} distinct character(s) hold their full counts.</p>
  </>

  if (scene.id === 'sorted') return <>
    <Bars label="Tally sorted by count" entries={frame.order} empty="Nothing to sort." />
  </>

  if (scene.id === 'building') return <ol>{frames.map((f, i) => <li key={i}>
    <Blocks order={f.order} emitted={f.emitted} />
    <ResultLine result={f.result} />
  </li>)}</ol>

  // done
  return <>
    <Blocks order={frame.order} emitted={frame.emitted} />
    <ResultLine result={frame.result} length={text.length} />
  </>
}

// Each beat is the frame's own explanation, so the narration and the picture come from one trace step.
export function getLearningSteps({ scene, run }) {
  if (!run || !PHASE_SCENES.includes(scene.id)) return []
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

export default function LearningScenes({ scene, run }) {
  if (!PHASE_SCENES.includes(scene.id)) return <p>{scene.title}</p>
  return <>
    <CodeLines line={SCENE_CODE_LINE[scene.id]} />
    <Picture scene={scene} run={run} />
  </>
}
