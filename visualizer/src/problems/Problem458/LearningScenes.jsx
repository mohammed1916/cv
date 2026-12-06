// Guided-story scenes for Poor Pigs. Every picture is drawn from the trace frames of the same run,
// so each scene shows the state the code line just produced: rounds and outcomes, the label count
// after each pig, and the bucket encoding at the end.

const SCENE_TEXT = {
  start: 'Each pig ends in one of rounds + 1 outcomes: it dies in one of the test rounds, or it survives them all. Those outcomes form the pig\'s label.',
  init: 'Start with zero pigs. The empty labelling is the only one, so it can tell apart a single bucket.',
  check: 'Compare the label count with the bucket count. While there are too few labels, the loop needs another pig.',
  add: 'Add one pig. Every existing labelling extends with each of the new pig\'s outcomes, so the label count is multiplied by the outcomes per pig.',
  done: 'The loop has stopped with enough labels. The example bucket is written as one outcome per pig.',
}

const PHASE_IDS = ['start', 'init', 'check', 'add', 'done']

const TILE = {
  display: 'flex', flexDirection: 'column', gap: 2, padding: 10, borderRadius: 8, border: '2px solid',
}

const CHIP = {
  display: 'inline-flex', alignItems: 'center', padding: '4px 8px', borderRadius: 6,
  border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: 12,
}

// Frames of one phase in the run. Scene ids are the phase ids from algorithm.js.
function framesFor(run, sceneId) {
  return run?.frames?.filter(frame => frame.phase === sceneId) ?? []
}

export function getLearningSteps({ scene, run }) {
  if (!run || !PHASE_IDS.includes(scene.id)) return []
  return framesFor(run, scene.id).map(frame => ({
    title: scene.title,
    narration: `${SCENE_TEXT[scene.id]} ${frame.message}`,
    frame,
  }))
}

function Tiles({ frame }) {
  return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
    <div style={{ ...TILE, background: '#dbeafe', borderColor: '#3b82f6', color: '#1e40af' }}>
      <span style={{ fontSize: 11, fontWeight: 700 }}>Test rounds</span>
      <strong style={{ fontSize: 24 }}>{frame.rounds}</strong>
      <small style={{ fontSize: 10 }}>floor({frame.minutesToTest} / {frame.minutesToDie})</small>
    </div>
    <div style={{ ...TILE, background: '#dbeafe', borderColor: '#3b82f6', color: '#1e40af' }}>
      <span style={{ fontSize: 11, fontWeight: 700 }}>Outcomes per pig</span>
      <strong style={{ fontSize: 24 }}>{frame.states}</strong>
      <small style={{ fontSize: 10 }}>rounds + 1</small>
    </div>
    <div style={{ ...TILE, background: '#fef3c7', borderColor: '#fcd34d', color: '#92400e' }}>
      <span style={{ fontSize: 11, fontWeight: 700 }}>Pigs so far</span>
      <strong style={{ fontSize: 24 }}>{frame.pigs}</strong>
      <small style={{ fontSize: 10 }}>{frame.pigs === 0 ? 'no pigs yet' : `${frame.states}^${frame.pigs} labels`}</small>
    </div>
  </div>
}

// Label count against the bucket count. Turns green once every bucket can have its own label.
function LabelMeter({ frame }) {
  const { capacity, buckets, states, pigs } = frame
  const covered = capacity >= buckets
  const width = Math.min(100, Math.round((capacity / buckets) * 100))
  return <section aria-label="Label count against buckets">
    <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Labels {states}^{pigs} = {capacity} against {buckets} buckets</h4>
    <div role="img" aria-label={`${capacity} labels for ${buckets} buckets`}
      style={{ height: 18, borderRadius: 6, background: '#f3f4f6', border: '1px solid #d1d5db', overflow: 'hidden' }}>
      <div style={{ width: `${width}%`, height: '100%', background: covered ? '#22c55e' : '#60a5fa', transition: 'width .2s' }} />
    </div>
    <p style={{ fontSize: 11, margin: '6px 0 0', color: 'var(--text-muted)' }}>
      {covered ? 'Enough labels: every bucket can have its own.' : 'Not enough labels yet.'}
    </p>
  </section>
}

// One chip per pig, capped so a long run stays readable.
function PigRow({ pigs }) {
  const shown = Math.min(pigs, 8)
  if (pigs === 0) return <p style={{ fontSize: 12 }}>No pigs are in use yet.</p>
  return <div aria-label="Pigs" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {Array.from({ length: shown }, (_, index) => <span key={index} style={{ ...CHIP, background: '#fef3c7', borderColor: '#92400e', color: '#0f172a' }}>pig {index + 1}</span>)}
    {pigs > shown && <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>+{pigs - shown} more</span>}
  </div>
}

// Every outcome a single pig can have, labelled by the round it dies in.
function OutcomeChips({ frame }) {
  const outcomes = Array.from({ length: frame.states }, (_, k) => k)
  return <div aria-label="Outcomes for one pig" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {outcomes.map(k => <span key={k} style={{ ...CHIP, background: 'var(--surface)', color: 'var(--text)' }}>
      {k === 0 ? 'survives' : `dies in round ${k}`}
    </span>)}
  </div>
}

function ExampleEncoding({ frame }) {
  if (frame.exampleDigits === undefined) return null
  if (frame.pigs === 0) {
    return <p style={{ fontSize: 12 }}>Bucket {frame.exampleBucket} is the only bucket, so no pig is needed to find it.</p>
  }
  return <section aria-label="Example bucket encoding">
    <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Example: bucket {frame.exampleBucket} as one outcome per pig</h4>
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
      <thead><tr><th style={cellHead}>Pig</th><th style={cellHead}>Outcome digit</th><th style={cellHead}>Meaning</th></tr></thead>
      <tbody>
        {frame.exampleDigits.map((digit, index) => <tr key={index}>
          <td style={cellBody}>{index + 1}</td>
          <td style={cellBody}><strong>{digit}</strong></td>
          <td style={cellBody}>{digit === 0 ? 'survives every round' : `dies in test round ${digit}`}</td>
        </tr>)}
      </tbody>
    </table>
  </section>
}

const cellHead = { border: '1px solid var(--border)', padding: '4px 8px', textAlign: 'left' }
const cellBody = { border: '1px solid var(--border)', padding: '4px 8px', textAlign: 'left' }

export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame ?? framesFor(run, scene.id)[0] ?? run?.frames?.[0]
  if (!frame) return null
  const sceneBody = {
    start: <>
      <Tiles frame={frame} />
      <h4 style={{ margin: '12px 0 6px', fontSize: 12 }}>One pig can end in these outcomes</h4>
      <OutcomeChips frame={frame} />
    </>,
    init: <>
      <Tiles frame={frame} />
      <PigRow pigs={frame.pigs} />
      <LabelMeter frame={frame} />
    </>,
    check: <>
      <Tiles frame={frame} />
      <LabelMeter frame={frame} />
      <p style={{ fontSize: 12 }}>
        {frame.compare ? `${frame.compare.verdict}` : ''}
      </p>
    </>,
    add: <>
      <Tiles frame={frame} />
      <PigRow pigs={frame.pigs} />
      <LabelMeter frame={frame} />
    </>,
    done: <>
      <Tiles frame={frame} />
      <LabelMeter frame={frame} />
      <ExampleEncoding frame={frame} />
    </>,
  }[scene.id]
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>{sceneBody ?? null}</div>
}
