// Scenes for the guided story. Every picture is drawn from frames the solver already records.
import { buildTrace, parseInput } from './algorithm'

// Scene ids and stage layout for storyGuide.guidedTutorial. The shared wiring owner adds this to the guide.
export const GUIDE_STAGES = [
  {
    id: 'problem', label: 'Problem', title: 'Understand the problem',
    scenes: [
      { id: 'input-output', title: 'Input and output' },
      { id: 'expected-answer', title: 'Expected answer' },
    ],
  },
  {
    id: 'requirements', label: 'Requirements', title: 'Understand the requirements',
    scenes: [
      { id: 'req-two-plus', title: 'Only two plus signs flip' },
      { id: 'req-one-pair-one-state', title: 'Each pair gives one state' },
      { id: 'edge-single-sign', title: 'Edge: one sign' },
      { id: 'edge-no-pair', title: 'Edge: no plus pair' },
    ],
  },
  {
    id: 'intuition', label: 'Intuition', title: 'Develop intuition',
    scenes: [
      { id: 'intuition-scan-once', title: 'One left-to-right scan' },
      { id: 'intuition-copy-state', title: 'Copy and flip' },
    ],
  },
  {
    id: 'implementation', label: 'Implementation', title: 'Follow the code',
    scenes: [
      { id: 'impl-check-pair', title: 'Check each pair' },
      { id: 'impl-record-flip', title: 'Record a flipped state' },
      { id: 'impl-done', title: 'Return the list' },
    ],
  },
]

export const SCENE_TEXT = {
  'input-output': 'The input is one row of plus and minus signs. The output is every row you can reach with exactly one move.',
  'expected-answer': 'The expected answer is the list of distinct rows after one move, in the order their pairs appear from left to right.',
  'req-two-plus': 'A move needs two adjacent plus signs. Any pair that is not both plus is skipped.',
  'req-one-pair-one-state': 'Each adjacent plus pair gives its own next state. Two pairs that share a sign give two different states.',
  'edge-single-sign': 'With one sign there is no neighbour, so no move is possible and the list stays empty.',
  'edge-no-pair': 'When no two plus signs touch, no move exists and the answer is empty.',
  'intuition-scan-once': 'Walk the row once and check each neighbouring pair. Nothing needs to be revisited, because each pair is independent of the others.',
  'intuition-copy-state': 'A move never changes the row in place for the answer. Each recorded state is a fresh copy with only that pair turned into minus signs.',
  'impl-check-pair': 'The loop checks positions i and i+1 on each pass. Only a pair of plus signs leads to a recorded state.',
  'impl-record-flip': 'When the pair is plus plus, the code builds the new row with those two positions set to minus and appends it.',
  'impl-done': 'The loop has checked every pair, so the list holds every reachable state.',
}

// Authored samples for requirement scenes. They are not statement examples.
const SAMPLE_SPLIT = '+-++'
const SAMPLE_OVERLAP = '+++'
const SAMPLE_NONE = '+-+-'
const SAMPLE_ONE = '+'

const sampleRun = text => buildTrace(parseInput(text))

// Returns the frames a scene reads from the run. Empty when the scene is not an implementation step.
function framesFor(sceneId, run) {
  if (sceneId === 'impl-check-pair') return run.frames.filter(frame => frame.phase === 'process')
  if (sceneId === 'impl-record-flip') return run.frames.filter(frame => frame.phase === 'flip')
  if (sceneId === 'impl-done') return run.frames.filter(frame => frame.phase === 'done')
  return []
}

const CELL = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plus: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700 },
  minus: { background: 'var(--surface)', color: 'var(--text-muted, var(--text))', opacity: 0.7 },
  pair: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  changed: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', textDecoration: 'underline' },
}

// One row of signs. Positions in `marked` are highlighted; `changed` marks positions a move turned to minus.
function SignRow({ label, text, marked = [], changed = [] }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...text].map((sign, i) => {
      const style = changed.includes(i) ? CELL.changed : marked.includes(i) ? CELL.pair : sign === '+' ? CELL.plus : CELL.minus
      return <span key={i} style={{ ...CELL.base, ...style }}>
        <span>{sign}</span>
        <small style={{ fontSize: '0.7em' }}>{i}</small>
      </span>
    })}
  </div>
}

// Lists each adjacent pair with its plus count, marking the pairs that can flip.
function PairList({ text }) {
  const pairs = []
  for (let i = 0; i + 1 < text.length; i++) pairs.push({ i, pair: text.slice(i, i + 2) })
  return <>
    <SignRow label={`Row ${text}`} text={text} marked={pairs.filter(p => p.pair === '++').flatMap(p => [p.i, p.i + 1])} />
    <ul>{pairs.map(({ i, pair }) => <li key={i}>
      Positions {i} and {i + 1} hold <code>{pair}</code>: {pair === '++' ? 'both plus, so this pair can flip.' : 'not both plus, so it cannot flip.'}
    </li>)}</ul>
  </>
}

function StateList({ states, empty = 'none' }) {
  if (!states.length) return <p><em>{empty}</em></p>
  return <ol>{states.map((state, k) => <li key={k}><code>{state}</code></li>)}</ol>
}

function Outcome({ run }) {
  return <>
    <SignRow label="Input row" text={run.input} />
    <p>Result for the current input: <output>{run.result.length ? run.result.join(', ') : 'empty list'}</output></p>
  </>
}

function FrameCard({ frame }) {
  return <section aria-label="Scan step">
    <SignRow label="State at this step" text={frame.state} marked={frame.index === null ? [] : [frame.index, frame.index + 1]} changed={frame.flipped ? [frame.index, frame.index + 1] : []} />
    <p>{frame.why}</p>
    {frame.compare && <p>{frame.compare.verdict}</p>}
  </section>
}

function RecordedStates({ run, frame }) {
  return <>
    <SignRow label="Row before the flip" text={run.input} marked={[frame.index, frame.index + 1]} />
    <SignRow label="Row after the flip" text={frame.flipped} changed={[frame.index, frame.index + 1]} />
    <p>{frame.why}</p>
    <p>Recorded so far: {frame.output.length}.</p>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frames = framesFor(scene.id, run)
  if (frames.length) return frames.map(frame => ({ title: scene.title, narration: frame.why, frame }))
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-two-plus') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PairList text={SAMPLE_SPLIT} />
  </>

  if (id === 'req-one-pair-one-state') {
    const sample = sampleRun(SAMPLE_OVERLAP)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <SignRow label="Row with overlapping pairs" text={SAMPLE_OVERLAP} marked={[0, 1, 2]} />
      <StateList states={sample.result} />
    </>
  }

  if (id === 'edge-single-sign') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SignRow label="Single sign" text={SAMPLE_ONE} />
    <StateList states={sampleRun(SAMPLE_ONE).result} empty="empty list" />
  </>

  if (id === 'edge-no-pair') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PairList text={SAMPLE_NONE} />
    <StateList states={sampleRun(SAMPLE_NONE).result} empty="empty list" />
  </>

  if (id === 'intuition-scan-once') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SignRow label="Row for the scan" text={run.input} />
    <p>The scan covers {Math.max(0, run.input.length - 1)} pairs, one per position from 0 to {run.input.length - 2}.</p>
  </>

  if (id === 'intuition-copy-state') {
    const flips = run.frames.filter(frame => frame.phase === 'flip')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <StateList states={flips.map(frame => frame.flipped)} empty="no flips for this row" />
    </>
  }

  const frames = framesFor(id, run)
  if (id === 'impl-check-pair') return <>
    <p>{SCENE_TEXT[id]}</p>
    {frames.map((frame, k) => <FrameCard key={k} frame={frame} />)}
  </>

  if (id === 'impl-record-flip') {
    if (!frames.length) return <p>No pair is “++” for the current input, so nothing is recorded.</p>
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {frames.map((frame, k) => <RecordedStates key={k} run={run} frame={frame} />)}
    </>
  }

  if (id === 'impl-done') {
    const done = frames[0]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <StateList states={done ? done.result : run.result} empty="empty list" />
      <p>{done ? done.why : ''}</p>
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
