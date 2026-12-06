// Scenes for the guided story. Every picture is drawn from the frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

// Scene ids for this problem, in story order. The wiring reads this list when it builds the stage.
export const LEARNING_SCENE_IDS = [
  'input-output',
  'impl-start',
  'impl-check',
  'impl-sum',
  'impl-replace',
  'impl-done',
  'edge-one-digit',
  'edge-nine-multiple',
  'chosen-strategy',
]

// Each implementation scene shows the frames of one phase of the code.
const PHASE_FOR_SCENE = {
  'impl-start': 'init',
  'impl-check': 'check',
  'impl-sum': 'sum',
  'impl-replace': 'replace',
  'impl-done': 'done',
}

// Narration for every scene. Each beat is two to three sentences and is written for this problem.
const SCENE_TEXT = {
  'input-output': 'The input is one non-negative integer, at most 2^31 - 1. The output is a single digit: the number that remains after digit sums are repeated. Zero stays zero.',
  'impl-start': 'The walkthrough starts with the given number. Nothing has been added yet, so the running total is empty.',
  'impl-check': 'The loop asks whether the current number has two or more digits. It compares the number with ten: at ten or more another round runs, and below ten the loop stops.',
  'impl-sum': 'Each decimal digit of the current number is read from left to right and added to the running total. The highlighted digit is the one being added right now.',
  'impl-replace': 'When every digit has been added, the total replaces the number. The next check starts from this new value, and the list of values grows by one.',
  'impl-done': 'The number is now below ten, so it is the answer. The function returns it.',
  'edge-one-digit': 'A number below ten already has one digit. The loop never runs, so the number is returned unchanged.',
  'edge-nine-multiple': 'For a positive multiple of nine, the digit sums keep giving a multiple of nine until the result is 9 itself. Zero is the only value that stays zero. This is why the answer is never 0 for a positive input.',
  'chosen-strategy': 'Repeating digit sums is simple and fast enough, because each round shrinks the number a lot. The closed form gives the same answer in constant time, but the loop shows the rule the problem describes.',
}

// Own example inputs, chosen for this walkthrough and not copied from any statement.
const EDGE_INPUTS = {
  'edge-one-digit': 7,
  'edge-nine-multiple': 99,
}

// The frames of this run, filtered to the phase a scene shows. A scene can be empty for some inputs.
function framesFor(sceneId, run) {
  const phase = PHASE_FOR_SCENE[sceneId]
  return phase ? run.frames.filter(frame => frame.phase === phase) : []
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    return framesFor(scene.id, run).map(frame => ({
      title: scene.title,
      narration: `${SCENE_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// A row of digits. The active digit is highlighted and the digits already added are tinted.
function DigitRow({ digits, activeIndex = -1, doneBefore = -1 }) {
  return <div aria-label="Digits" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {digits.map((digit, index) => {
      const active = index === activeIndex
      const done = index < doneBefore
      return <span key={index} style={{
        minWidth: 30, textAlign: 'center', fontFamily: 'monospace', fontWeight: active ? 700 : 400,
        padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)',
        background: active ? 'var(--primary)' : done ? 'var(--surface-muted, var(--surface))' : 'var(--surface)',
        color: active ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>{digit}</span>
    })}
  </div>
}

// The values produced so far, oldest first. The newest value is the one on the right.
function ValueChain({ history }) {
  return <div aria-label="Values so far" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
    <span>Values:</span>
    {history.map((value, index) => <span key={index} style={{
      fontFamily: 'monospace', padding: '2px 8px', borderRadius: 4,
      background: index === history.length - 1 ? 'var(--primary)' : 'var(--surface)',
      color: index === history.length - 1 ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>{value}</span>)}
  </div>
}

// The loop test for one frame: the number is compared with ten.
function CheckFrame({ frame }) {
  const { compare } = frame
  return <div aria-label="Loop test">
    <p>Current number <output>{compare.left.value}</output> {compare.op} <output>{compare.right.value}</output> ({compare.right.label.toLowerCase()})</p>
    <p>{compare.verdict}</p>
  </div>
}

// Shows the digit being added, the running total, and the digits still to come.
function SumFrame({ frame }) {
  return <>
    <DigitRow digits={frame.digits} activeIndex={frame.index} doneBefore={frame.index} />
    <p>Running total after this digit: <output>{frame.running}</output></p>
  </>
}

// Shows the total becoming the new number, with the values produced so far.
function ReplaceFrame({ frame }) {
  return <>
    <p>The digit sum <output>{frame.running}</output> replaces the number.</p>
    <ValueChain history={frame.history} />
  </>
}

function DoneFrame({ frame }) {
  return <>
    <DigitRow digits={[frame.num]} />
    <p>Answer: <output>{frame.num}</output></p>
    <ValueChain history={frame.history} />
  </>
}

// Renders one phase. Each frame of the phase is a separate row, in the order the code runs it.
function PhaseScene({ sceneId, run }) {
  const frames = framesFor(sceneId, run)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    {sceneId === 'impl-start' && <>
      <DigitRow digits={frame.digits} />
      <ValueChain history={frame.history} />
    </>}
    {sceneId === 'impl-check' && <CheckFrame frame={frame} />}
    {sceneId === 'impl-sum' && <SumFrame frame={frame} />}
    {sceneId === 'impl-replace' && <ReplaceFrame frame={frame} />}
    {sceneId === 'impl-done' && <DoneFrame frame={frame} />}
  </li>)}</ol>
}

// A short run for an authored input, shown in edge scenes.
function EdgeExample({ sceneId }) {
  const input = EDGE_INPUTS[sceneId]
  if (input === undefined) return null
  const sample = buildTrace(parseInput(String(input)))
  return <section aria-label="Edge example">
    <p>Input <output>{input}</output> gives <output>{sample.result}</output>.</p>
    <ValueChain history={sample.frames[sample.frames.length - 1].history} />
  </section>
}

// Whole-run view: the demo number, its digits, and the values it passes through.
function Outcome({ run }) {
  const first = run.frames[0]
  return <>
    <DigitRow digits={first ? first.digits : []} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id] ?? scene.title

  if (PHASE_FOR_SCENE[id]) return <>
    <p>{text}</p>
    <PhaseScene sceneId={id} run={run} />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{text}</p>
    <EdgeExample sceneId={id} />
  </>

  if (id === 'input-output') return <>
    <p>{text}</p>
    <Outcome run={run} />
  </>

  return <p>{text}</p>
}

