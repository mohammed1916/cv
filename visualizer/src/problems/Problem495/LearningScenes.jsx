// Scenes for the guided story. Every picture is drawn from frames of the same trace the walkthrough uses,
// or from an authored sample input that is labelled as one.
import { buildTrace, parseInput } from './algorithm.js'

// Authored inputs for the picture scenes. They are original examples, not statement examples.
const SAMPLE_INPUT = '{"timeSeries":[0,3,9],"duration":5}'

export const EDGE_EXAMPLES = {
  'edge-single-attack': { label: 'One attack', input: '{"timeSeries":[7],"duration":4}' },
  'edge-zero-duration': { label: 'Zero duration', input: '{"timeSeries":[2,9],"duration":0}' },
  'edge-overlap-chain': { label: 'Attacks that all overlap', input: '{"timeSeries":[1,2,3],"duration":10}' },
}

const traceFor = text => buildTrace(parseInput(text))

// Implementation scenes show the trace frames that match one part of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start' || (frame.phase === 'done' && frame.activeLine === 2),
  'impl-gap': frame => frame.phase === 'gap',
  'impl-tail': frame => frame.phase === 'tail',
  'impl-done': frame => frame.phase === 'done' && frame.activeLine === 6,
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start the total at zero. With no attacks, the function returns zero straight away.',
  'impl-gap': 'Look at one attack and the attack after it. Add the smaller of the duration and the gap between them, because the second attack resets the poison.',
  'impl-tail': 'The last attack has no later attack to reset it, so the loop ends and the full duration is added.',
  'impl-done': 'Every gap and the final duration have been added, so the total is the answer.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a sorted list of attack times and one duration. Each attack poisons the target for that many seconds. The output is how many seconds the target is poisoned in total.',
  'req-attack-window': 'An attack at time t poisons the target for the window from t up to t plus the duration. A window is the full picture of one attack before anything else happens. Overlapping windows must not be counted twice.',
  'req-reset-rule': 'A new attack resets the poison, so the earlier attack only counts until the next attack starts. The part of its window after that moment is replaced. This is why each gap is capped by the duration.',
  'intuition-union': 'The question asks for the seconds covered by at least one window, which is the union of the windows. Adding the windows directly would double count any overlap. Counting only up to the next attack removes exactly that overlap.',
  'alt-mark-seconds': 'You could mark every poisoned second in a set and count the marks. That is correct, but it costs time proportional to the total duration. The gap method touches each attack once.',
  'chosen-strategy': 'The chosen method adds the smaller of the duration and the gap for every attack except the last, then adds the full duration for the last one. It takes one pass, so the time is O(n) and the extra space is O(1).',
  'edge-single-attack': 'With one attack there is no next attack, so the loop does not run. The only work is the final full duration.',
  'edge-zero-duration': 'A duration of zero means no second is ever poisoned. Every gap is capped to zero, so the answer is zero even though attacks happen.',
  'edge-overlap-chain': 'Here each attack starts before the previous window ends, so every gap is smaller than the duration. Each gap contributes only its own length, and the last attack adds the full duration.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// A timeline with one row per attack. The pale bar is the full window, the solid bar is the counted part.
function Timeline({ run, frame }) {
  const { timeSeries, duration } = run.input
  if (!timeSeries.length) return <p><em>There are no attacks, so there is no timeline.</em></p>
  const low = timeSeries[0]
  const high = timeSeries[timeSeries.length - 1] + duration
  const span = Math.max(1, high - low)
  const pct = value => `${((value - low) / span) * 100}%`
  const width = value => `${Math.max(0, (value / span) * 100)}%`
  const segments = frame?.segments ?? []
  return <figure aria-label="Attack timeline" style={{ margin: '8px 0' }}>
    {timeSeries.map((time, index) => {
      const segment = segments.find(item => item.index === index)
      const current = frame?.i === index
      return <div key={index} style={{ display: 'grid', gridTemplateColumns: '90px 1fr 70px', gap: 8, alignItems: 'center', fontSize: 12, marginBottom: 4 }}>
        <span style={{ fontWeight: current ? 800 : 400, color: current ? '#0f766e' : 'var(--text)' }}>attack {time}</span>
        <div style={{ position: 'relative', height: 18, borderRadius: 4, background: 'var(--surface2)', border: '1px solid var(--border)', overflow: 'hidden' }}>
          {duration > 0 && <div style={{ position: 'absolute', top: 0, bottom: 0, left: pct(time), width: width(duration), background: '#ccfbf1' }} />}
          {segment && segment.counted > 0 && <div style={{ position: 'absolute', top: 0, bottom: 0, left: pct(time), width: width(segment.counted), background: '#14b8a6' }} />}
        </div>
        <span style={{ fontFamily: 'monospace', textAlign: 'right', color: '#0f766e' }}>{segment ? `+${segment.counted}` : 'not yet'}</span>
      </div>
    })}
    <figcaption style={{ fontSize: 11, color: 'var(--text-muted)' }}>Pale bar: full {duration}-second window. Solid bar: the part counted before the next attack resets it.</figcaption>
  </figure>
}

// The comparison shown on a gap frame: the gap against the duration, and the value that is added.
function Compare({ frame }) {
  if (!frame?.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p style={{ fontSize: 13 }}>
    {left.label} <output>{left.value}</output> {op} {right.label.toLowerCase()} <output>{right.value}</output>. {verdict}
  </p>
}

function Total({ frame }) {
  return <p style={{ fontSize: 13 }}>Poisoned seconds so far: <output>{frame?.total ?? 0}</output></p>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <Timeline run={run} frame={frame} />
      <Compare frame={frame} />
      <Total frame={frame} />
    </li>)}</ol>
  }

  if (EDGE_EXAMPLES[id]) {
    const example = EDGE_EXAMPLES[id]
    const sample = traceFor(example.input)
    const last = sample.frames[sample.frames.length - 1]
    return <section aria-label="Edge example">
      <p><strong>{example.label}</strong></p>
      <p>{SCENE_TEXT[id]}</p>
      <Timeline run={sample} frame={last} />
      <p>Result for this example: <output>{sample.result}</output></p>
    </section>
  }

  const text = SCENE_TEXT[id]
  if (!text) return null
  const sample = traceFor(SAMPLE_INPUT)
  const last = sample.frames[sample.frames.length - 1]
  return <>
    <p>{text}</p>
    {id === 'req-attack-window' || id === 'req-reset-rule' || id === 'intuition-union'
      ? <><Timeline run={sample} frame={last} /><p>Sample input {SAMPLE_INPUT} gives <output>{sample.result}</output>.</p></>
      : null}
  </>
}
