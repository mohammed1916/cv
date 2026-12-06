// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough uses (run.frames).
// Scene ids are local to this folder; the walkthrough order is wired separately.

const SCENE_TEXT = {
  'input-output': 'We read the list nums and the gap k. Only pairs of values whose difference is exactly k count, and each such pair of values is counted once, however often the values repeat.',
  count: 'Before looking for partners, we tally how many times each value appears. After this, every distinct value is handled exactly once.',
  check: 'For each distinct value we look for its partner. With k above zero the partner is value + k. With k equal to zero a value needs at least two copies to pair with itself.',
  found: 'The partner is present, so this pair of values is added to the count. Because we only look upward from the smaller value, the same pair is never added twice.',
  done: 'Every distinct value has been checked, so the number of unique pairs is final.',
}

const STEP_TITLES = {
  'input-output': 'Input and output',
  count: 'Count the values',
  check: 'Look for a partner',
  found: 'Count a pair',
  done: 'Result',
}

// Which trace frames each scene shows. Input is the very first frame; the others follow the trace phase name.
const PHASE_FILTERS = {
  'input-output': frame => frame.phase === 'init',
  count: frame => frame.phase === 'count',
  check: frame => frame.phase === 'check',
  found: frame => frame.phase === 'found',
  done: frame => frame.phase === 'done',
}

const TILE = { border: '1px solid var(--border)', borderRadius: 6, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center' }

// Values from the input, with the current one highlighted and the input order shown.
function InputStrip({ frame }) {
  return <div aria-label="Input values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {frame.nums.map((num, index) => <span key={index} style={{ ...TILE, opacity: 0.8 }}>{num}</span>)}
  </div>
}

// The frequency table: one tile per distinct value with its count. The checked value is amber, its partner blue,
// and values already checked are dimmed.
function FrequencyStrip({ frame }) {
  const checked = new Set(frame.checked)
  if (!frame.counts.length) return <p><em>The table is empty.</em></p>
  return <div aria-label="Frequency table" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
    {frame.counts.map(([value, count]) => {
      const isValue = frame.value === value
      const isTarget = frame.target !== null && frame.target === value && frame.target !== frame.value
      return <span key={value} style={{
        ...TILE,
        minWidth: 56,
        borderWidth: 2,
        borderColor: isValue ? '#f59e0b' : isTarget ? '#0284c7' : 'var(--border)',
        background: isValue ? '#fef3c7' : isTarget ? '#e0f2fe' : 'transparent',
        opacity: checked.has(value) && !isValue ? 0.55 : 1,
      }}>
        <div style={{ fontWeight: 700 }}>{value}</div>
        <small>x{count}</small>
      </span>
    })}
  </div>
}

// The pairs counted so far, in the order they were found.
function PairList({ frame }) {
  if (!frame.pairs.length) return <p><em>No pairs yet.</em></p>
  return <div aria-label="Pairs found" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {frame.pairs.map(([a, b], index) => <span key={index} style={{ ...TILE, borderColor: '#10b981' }}>({a}, {b})</span>)}
  </div>
}

function FrameView({ frame }) {
  return <section aria-label={frame.phase}>
    <InputStrip frame={frame} />
    <FrequencyStrip frame={frame} />
    {frame.compare && <p>
      <output>{frame.compare.left.label}</output> is {frame.compare.left.value}; the check needs {frame.compare.right.value}. {frame.compare.verdict}
    </p>}
    <PairList frame={frame} />
    <p>{frame.message}</p>
  </section>
}

export function getLearningSteps({ scene, run }) {
  if (!run || !run.frames) return []
  const filter = PHASE_FILTERS[scene.id]
  if (!filter) return []
  const title = scene.title ?? STEP_TITLES[scene.id]
  const text = SCENE_TEXT[scene.id]
  return run.frames
    .filter(filter)
    .map(frame => ({ title, narration: `${text} ${frame.why}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const title = scene.title ?? STEP_TITLES[id]
  const text = SCENE_TEXT[id]
  if (!text) return <p>{title}</p>

  if (id === 'input-output') {
    const first = run?.frames?.[0]
    return <>
      <p>{text}</p>
      {first && <InputStrip frame={first} />}
      <p>Result for the current input: <output>{run?.result === undefined ? 'not decided' : String(run.result)}</output></p>
    </>
  }

  const frames = run?.frames ? run.frames.filter(PHASE_FILTERS[id]) : []
  if (!frames.length) return <>
    <p>{text}</p>
    <p>This step does not run for the current input.</p>
  </>
  return <>
    <p>{text}</p>
    <ol>{frames.map((frame, index) => <li key={index}><FrameView frame={frame} /></li>)}</ol>
  </>
}
