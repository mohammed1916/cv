// Guided-story scenes for Problem 239. Implementation scenes draw the trace frame they narrate,
// and the code block highlights the pseudocode line that frame reports as activeLine.
import { buildTrace, code, parseInput } from './algorithm.js'

export const SAMPLE_INPUT = '{"nums":[4,1,6,2,5,3],"k":3}'

const IMPLEMENTATION_PHASES = {
  'impl-start': 'init',
  'impl-pop-back': 'pop_back',
  'impl-push': 'push',
  'impl-pop-front': 'pop_front',
  'impl-record': 'record',
  'impl-done': 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty deque and an empty result. Nothing has been read yet, so no window is complete.',
  'impl-pop-back': 'While the back index holds a smaller value than the new one, remove it. The red cell is the index that was removed.',
  'impl-push': 'Append the new index to the back. The deque keeps the candidates for the maximum, with values that decrease from front to back.',
  'impl-pop-front': 'If the front index is before the window start, it has slid out of the window, so remove it from the front.',
  'impl-record': 'The window now has k values. The front of the deque is its maximum, so append that value to the result.',
  'impl-done': 'Every index has been read. The result holds one maximum for each full window.',
}

const SCENE_TEXT = {
  'problem-input': 'The input is an object with an integer list nums and a window size k. The output is one maximum for each run of k consecutive values, in order, so the output has length n minus k plus 1.',
  'req-window-slide': 'The window moves one step to the right each time. Each step drops the value on the left and adds one on the right, and the maximum of the new window is recorded.',
  'intuition-candidates': 'A smaller value that sits before a larger value can never be a window maximum again, because the larger value stays in the window at least as long. Such values can be dropped as soon as the larger one arrives.',
  'edge-k-one': 'With k equal to 1, every window is a single value. The deque never holds more than the current index, and the result is the input itself.',
  'edge-expired-front': 'Here the largest value leaves the window while a smaller value is still inside it. The front of the deque must be removed first, so the next maximum is the value that is still in range.',
  'edge-equal-values': 'The rule removes only strictly smaller values, so equal values stay in the deque. The front still expires by index, so equal values leave the window one at a time.',
  'alt-scan-each-window': 'Another method takes the maximum of every window directly. It is correct and easy to check, but overlapping windows repeat the same comparisons. With n values and window k, it does about n times k work.',
  'chosen-strategy': 'The deque keeps only candidates and checks the front for expiry. Each index enters and leaves the deque at most once, so the whole array takes O(n) time and the deque takes O(k) space.',
}

const EDGE_EXAMPLES = {
  'edge-k-one': { label: 'k = 1', input: '{"nums":[9,2,9],"k":1}' },
  'edge-expired-front': { label: 'Largest value expires', input: '{"nums":[9,1,2,3],"k":2}' },
  'edge-equal-values': { label: 'Equal values', input: '{"nums":[5,5,5,5],"k":2}' },
}

const CELL = {
  base: { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: 'var(--surface)', color: 'var(--text)' },
  window: { background: '#e0f2fe', borderColor: '#7dd3fc', color: '#0f172a' },
  deque: { outline: '2px solid #3b82f6' },
  front: { background: '#fbbf24', borderColor: '#b45309', color: '#0f172a', fontWeight: 700 },
  right: { boxShadow: '0 0 0 2px #0f766e' },
  removed: { background: '#fee2e2', borderColor: '#dc2626', color: '#0f172a' },
}

// Draws the array, the current window, the deque and the results recorded so far.
// With no frame it shows only the array and the window size.
function Board({ nums, k, frame }) {
  const left = frame?.left ?? 0
  const right = frame?.right ?? -1
  const dq = frame?.dq ?? []
  const front = dq[0] ?? -1
  return <div aria-label="Array and deque">
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {nums.map((value, i) => {
        const inWindow = right >= 0 && i >= left && i <= right
        const style = { ...CELL.base,
          ...(inWindow ? CELL.window : {}),
          ...(dq.includes(i) && i !== front ? CELL.deque : {}),
          ...(i === front && inWindow ? CELL.front : {}),
          ...(i === right ? CELL.right : {}),
          ...(i === frame?.popped ? CELL.removed : {}) }
        return <span key={i} style={style}>
          <span>{value}</span>
          <small style={{ fontSize: '0.7em' }}>{i}</small>
        </span>
      })}
    </div>
    {frame && <p style={{ margin: '6px 0', fontSize: 12 }}>
      Window [{Math.max(left, 0)}..{Math.max(right, 0)}] of size k={k}. Deque: {dq.length === 0 ? 'empty' : dq.map((i, p) => `[${i}]=${nums[i]}${p === 0 ? ' (front)' : ''}`).join(', ')}.
      {' '}Result so far: {frame.res.length === 0 ? 'none' : `[${frame.res.join(', ')}]`}.
    </p>}
  </div>
}

// The pseudocode with the frame's activeLine marked, so the picture and the line match.
function CodeLines({ activeLine }) {
  return <pre aria-label="Pseudocode" style={{ fontSize: 12, margin: '8px 0', whiteSpace: 'pre-wrap' }}>
    {code.map((line, i) => <div key={i} style={{ fontWeight: i + 1 === activeLine ? 700 : 400, background: i + 1 === activeLine ? 'var(--primary)' : 'transparent', color: i + 1 === activeLine ? 'var(--on-primary, #fff)' : 'var(--text)' }}>{line}</div>)}
  </pre>
}

// Own input for the non-trace scenes. It is traced locally so the picture never depends on the user's run.
function sampleFrames(input = SAMPLE_INPUT) {
  return buildTrace(parseInput(input))
}

function SlideWindows() {
  const { input } = sampleFrames()
  const { nums, k } = input
  const windows = Array.from({ length: nums.length - k + 1 }, (_, start) => ({ start, max: Math.max(...nums.slice(start, start + k)) }))
  return <div aria-label="Each window and its maximum" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    {windows.map(({ start, max }) => <span key={start} style={{ border: '1px solid var(--border)', borderRadius: 6, padding: '4px 8px', fontFamily: 'monospace' }}>
      [{nums.slice(start, start + k).join(', ')}] to <strong>{max}</strong>
    </span>)}
  </div>
}

function CandidateExample() {
  const { frames, input } = sampleFrames()
  const frame = frames.find(item => item.phase === 'pop_back')
  if (!frame) return null
  return <>
    <Board nums={input.nums} k={input.k} frame={frame} />
    <CodeLines activeLine={frame.activeLine} />
  </>
}

function EdgeExample({ id }) {
  const example = EDGE_EXAMPLES[id]
  const { frames, input, result } = sampleFrames(example.input)
  const last = frames.at(-1)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: result <output>{`[${result.join(', ')}]`}</output></p>
    <Board nums={input.nums} k={input.k} frame={last} />
  </section>
}

function ScanCount() {
  const { input } = sampleFrames()
  const { nums, k } = input
  const windows = nums.length - k + 1
  return <p>For this sample, scanning gives {windows} windows of {k} comparisons each, which is {windows * (k - 1)} comparisons. The deque handles the same array with one push and at most one pop per index.</p>
}

// Shared implementation view: one frame, its code line and the frame's own explanation.
function FrameScene({ frame, text, nums, k }) {
  return <>
    <p>{text}</p>
    <Board nums={nums} k={k} frame={frame} />
    <CodeLines activeLine={frame.activeLine} />
    <p><em>{frame.why}</em></p>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPLEMENTATION_PHASES[scene.id]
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

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const nums = run?.input?.nums ?? []
  const k = run?.input?.k ?? 1
  if (IMPLEMENTATION_PHASES[id]) {
    const frame = beat?.frame ?? run?.frames.find(item => item.phase === IMPLEMENTATION_PHASES[id])
    if (!frame) return <p>{IMPLEMENTATION_TEXT[id]}</p>
    return <FrameScene frame={frame} text={IMPLEMENTATION_TEXT[id]} nums={nums} k={k} />
  }
  if (id === 'problem-input') {
    const { input } = sampleFrames()
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Board nums={input.nums} k={input.k} />
    </>
  }
  if (id === 'req-window-slide') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SlideWindows />
  </>
  if (id === 'intuition-candidates') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CandidateExample />
  </>
  if (EDGE_EXAMPLES[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample id={id} />
  </>
  if (id === 'alt-scan-each-window') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ScanCount />
  </>
  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run?.frames.at(-1) && <Board nums={nums} k={k} frame={run.frames.at(-1)} />}
  </>
  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
