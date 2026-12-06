// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

export const SCENE_TEXT = {
  'input-output': 'The input is a positive target and a list of positive integers. The output is the length of the shortest contiguous run whose sum reaches the target. If no run reaches it, the output is 0.',
  'req-contiguous': 'A run is contiguous when its numbers sit next to each other with no gaps. Every candidate answer is therefore a window with a left end and a right end. The window is the only shape the method has to consider.',
  'req-sum-check': 'The window sum is compared with the target each time the window changes. A sum that reaches the target makes the window a candidate. A smaller sum means the window must grow to the right.',
  'intuition-shrink-keeps-best': 'Once a window reaches the target, moving its left end right can only lower the sum. A shorter window is the only thing that can improve the answer, so the method shrinks as far as it can. Each shrink step is checked against the best length found so far.',
  'chosen-strategy': 'The window moves right once per number and left at most once per number. Each number enters and leaves the window at most once, so the whole pass takes O(n) time. The window needs only a few integers, so the extra space is O(1).',
  'edge-single-number': 'With one number, the window is either that number alone or empty. Here the number alone reaches the target, so the answer is 1. The check confirms that the loop never needs a second number.',
  'edge-no-window': 'Here the sum of every run stays below the target, so no window is ever recorded. The best length stays at infinity and the method returns 0. An answer of 0 is a valid result, not an error.',
  'edge-whole-array': 'Here only the whole array reaches the target, so the window must grow to the last number before anything is recorded. The answer is the full length. The left end never moves while the window grows.',
}

// Implementation scenes show the trace frames of one phase.
const PHASE_FOR_SCENE = {
  'impl-start': 'init',
  'impl-expand': 'expand',
  'impl-record': 'record',
  'impl-shrink': 'shrink',
  'impl-done': 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty window, so the left end is 0, the sum is 0, and no best length exists yet.',
  'impl-expand': 'Move the right end onto the next number and add it to the sum. The window now covers one more number.',
  'impl-record': 'While the sum reaches the target, the window is a candidate. Keep its length only if it is shorter than the best so far.',
  'impl-shrink': 'Remove the number at the left end and move the left end one step right. The loop then checks the sum again.',
  'impl-done': 'Every right end has been scanned, so the loop stops. Return the best length, or 0 when no window reached the target.',
}

// Authored edge inputs, each tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-single-number', label: 'One number reaches the target', input: '4, [4]' },
  { sceneId: 'edge-no-window', label: 'No run reaches the target', input: '50, [1,2,3]' },
  { sceneId: 'edge-whole-array', label: 'Only the whole array reaches it', input: '6, [1,2,3]' },
]

const CELL_STYLE = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  outside: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.5 },
  window: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  best: { background: 'var(--surface)', color: 'var(--text)', outline: '2px solid var(--primary)' },
}

// Replays the frame's own window: numbers inside [left..right] are the window, and the best window is outlined.
function WindowRow({ label, nums, left, right, bestWindow }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {nums.map((value, i) => {
      const inWindow = right >= 0 && i >= left && i <= right
      const inBest = bestWindow && i >= bestWindow.left && i <= bestWindow.right
      const state = inWindow ? 'window' : inBest ? 'best' : 'outside'
      const caption = [right >= 0 && i === left ? 'left' : '', i === right ? 'right' : ''].filter(Boolean).join(' / ') || String(i)
      return <span key={i} style={{ ...CELL_STYLE.base, ...CELL_STYLE[state] }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{caption}</small>
      </span>
    })}
  </div>
}

// Finds the first frame matching test in the run. If the run never reaches it, uses an authored sample run instead.
function pickFrame(run, test, fallbackInput) {
  const own = run.frames.find(test)
  if (own) return { nums: run.input.nums, frame: own }
  const sample = traceFor(fallbackInput)
  return { nums: sample.input.nums, frame: sample.frames.find(test) }
}

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

function FrameList({ frames }) {
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <WindowRow label={`Window after step ${index + 1}`} nums={frame.nums} left={frame.left} right={frame.right} bestWindow={frame.bestWindow} />
    <p><small>window sum {frame.total} against target {frame.target}{frame.best === null ? ', best not set' : `, best ${frame.best}`}</small></p>
  </li>)}</ol>
}

function Outcome({ run }) {
  const { nums, target } = run.input
  const final = run.frames[run.frames.length - 1]
  return <>
    <WindowRow label="Input numbers" nums={nums} left={0} right={-1} bestWindow={final?.bestWindow ?? null} />
    <p>Target <output>{target}</output>. Result for the current input: <output>{run.result}</output></p>
  </>
}

function ContiguousExample({ run }) {
  const { nums, frame } = pickFrame(run, f => f.phase === 'record', '7, [2,5,1,3,4]')
  if (!frame) return <p>This input never reaches the target, so no window is recorded.</p>
  return <>
    <WindowRow label="Contiguous window" nums={nums} left={frame.left} right={frame.right} />
    <p>The window [{frame.left}..{frame.right}] is contiguous, and its sum is {frame.total}.</p>
  </>
}

function SumCheck({ run }) {
  const { nums, frame } = pickFrame(run, f => f.phase === 'expand' && f.total >= f.target, '7, [2,5,1,3,4]')
  if (!frame) return <p>No expansion reaches the target for the current input.</p>
  const { left, right, total, target } = frame
  return <>
    <WindowRow label="Window that reaches the target" nums={nums} left={left} right={right} />
    <p>Sum {total} is at least target {target}, so this window is a candidate.</p>
  </>
}

// Every candidate window in order, with the best length after it. The shrink loop only ever lowers the best.
function ShrinkKeepsBest({ run }) {
  const records = run.frames.filter(frame => frame.phase === 'record')
  if (!records.length) return <p>This input never reaches the target, so the best length stays at infinity.</p>
  return <>
    <ol>{records.map((frame, k) => <li key={k}>
      <WindowRow label={`Candidate ${k + 1}`} nums={frame.nums} left={frame.left} right={frame.right} />
      <p>Length {frame.right - frame.left + 1}, best now {frame.best}.</p>
    </li>)}</ol>
    <p>Each candidate is only kept when it is shorter, so the final best is {run.result === 0 ? 'none' : run.result}.</p>
  </>
}

// Each number enters once and the left end moves at most once per number.
function StrategyCounts({ run }) {
  const n = run.input.nums.length
  const done = run.frames.find(frame => frame.phase === 'done')
  const expands = run.frames.filter(frame => frame.phase === 'expand').length
  return <>
    <p>{expands} expansions for {n} numbers. The left end moved {done?.left ?? 0} times, never past the right end.</p>
    <p>Total work is about {expands + (done?.left ?? 0)} window moves, which grows linearly with n.</p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  const final = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <WindowRow label="Example numbers" nums={sample.input.nums} left={final.left} right={final.right} bestWindow={final.bestWindow} />
    <p>Target <output>{sample.input.target}</output>. Result for this example: <output>{sample.result}</output></p>
  </section>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    return run.frames.filter(frame => frame.phase === phase).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (PHASE_FOR_SCENE[id]) {
    const frames = run.frames.filter(frame => frame.phase === PHASE_FOR_SCENE[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <FrameList frames={frames} />
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-contiguous') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ContiguousExample run={run} />
  </>

  if (id === 'req-sum-check') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SumCheck run={run} />
  </>

  if (id === 'intuition-shrink-keeps-best') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ShrinkKeepsBest run={run} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <StrategyCounts run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
