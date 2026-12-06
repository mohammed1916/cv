// Guided-learning scenes for Problem 84. Every picture is drawn from frames of the same run the walkthrough uses.
import { buildTrace } from './algorithm.js'

const IMPLEMENTATION = {
  'impl-start': frame => frame.phase === 'init',
  'impl-read': frame => frame.phase === 'iterate',
  'impl-pop': frame => frame.phase === 'pop',
  'impl-push': frame => frame.phase === 'push',
  'impl-flush': frame => frame.phase === 'finalize',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty stack and best = 0, because no rectangle has been measured yet.',
  'impl-read': 'Read the next bar. Its start is its own index for now, because it may reach further left once taller bars are removed.',
  'impl-pop': 'The bar on top is taller than the current bar, so it cannot reach past the current bar. Its rectangle ends just before the current bar, and its width is the current index minus its start.',
  'impl-push': 'Push the current bar with the start it can reach back to. The stack stays in increasing height from bottom to top.',
  'impl-flush': 'After the last bar, each bar still on the stack reaches the right edge. Its width is n minus its start.',
  'impl-done': 'Every bar has been pushed and measured, so best is the largest rectangle.',
}

// Narration for scenes that do not replay a single frame.
const SCENE_TEXT = {
  'input-output': 'The input is a list of bar heights, each bar one unit wide. The output is the area of the largest rectangle that fits entirely inside the histogram.',
  'expected-answer': 'A rectangle is limited by the shortest bar it covers. So the best rectangle has a height taken from one bar, and it extends left and right as far as every bar stays at least that tall.',
  'edge-equal-and-zero': 'Equal heights are not popped, because the rule pops only strictly taller bars, so the earlier start is kept. A zero bar pops everything above it. A popped start is always before the current index, so no width is negative.',
}

// Sample for the edge scene: equal neighbours and a zero bar.
const EDGE_HEIGHTS = [3, 3, 0, 2]

const COLUMN_WIDTH = 34
const MAX_BAR = 110

// Bars drawn at their real heights. The current bar is strong, bars inside the measured rectangle are tinted.
function Histogram({ frame }) {
  const { heights, i, rect } = frame
  const max = Math.max(1, ...heights)
  return <div aria-label="Histogram of bar heights" style={{ display: 'flex', alignItems: 'flex-end', gap: 4, borderBottom: '2px solid var(--border)', padding: '0 2px' }}>
    {heights.map((h, k) => {
      const inRect = rect && k >= rect.start && k <= rect.end
      const current = k === i
      return <div key={k} style={{ width: COLUMN_WIDTH, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end' }}>
        <small style={{ fontFamily: 'monospace' }}>{h}</small>
        <div style={{
          width: '100%', height: Math.max(2, (h / max) * MAX_BAR), borderRadius: '4px 4px 0 0',
          background: current ? 'var(--primary)' : inRect ? 'var(--primary)' : 'var(--surface)',
          opacity: inRect && !current ? 0.5 : 1, border: '1px solid var(--border)',
        }} />
        <small style={{ fontFamily: 'monospace' }}>{k}</small>
      </div>
    })}
  </div>
}

// The stack drawn bottom to top, so the top entry is on the right.
function StackChips({ stack }) {
  if (!stack?.length) return <small>stack is empty</small>
  return <div aria-label="Stack of (start, height)" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>Stack (top on right):</span>
    {stack.map((entry, k) => <span key={k} style={{ fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 6, padding: '2px 6px', background: 'var(--surface)' }}>
      ({entry.start}, {entry.h})
    </span>)}
  </div>
}

// The rectangle measured in this frame, as width times height.
function Measure({ frame }) {
  if (!frame.rect) return null
  const { start, end, height } = frame.rect
  return <p>Rectangle: bars {start} to {end}, height {height}, width {end - start + 1}, area <output>{frame.area}</output>.</p>
}

function FrameView({ frame, text }) {
  return <>
    <p>{text}</p>
    <Histogram frame={frame} />
    {frame.compare && <p>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}. {frame.compare.verdict}</p>}
    <Measure frame={frame} />
    <StackChips stack={frame.stack} />
    <p>best area so far: <output>{frame.best}</output></p>
    <p role="status">{frame.message}</p>
  </>
}

// Sample run for the edge scene. It shows the final frame and the measured rectangles.
function EdgeExample() {
  const sample = buildTrace(EDGE_HEIGHTS)
  const last = sample.frames[sample.frames.length - 1]
  const pops = sample.frames.filter(frame => frame.phase === 'pop')
  return <>
    <p>{SCENE_TEXT['edge-equal-and-zero']}</p>
    <Histogram frame={{ heights: EDGE_HEIGHTS, i: -1, rect: null }} />
    <ol>{pops.map((frame, k) => <li key={k}>{frame.message}</li>)}</ol>
    <p>Result for {`[${EDGE_HEIGHTS.join(',')}]`}: <output>{sample.result}</output>. The bar at index 2 pops both earlier bars, and the bar of height 2 that follows has width 1.</p>
    <p>Final best: <output>{last.best}</output></p>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (IMPLEMENTATION[id]) {
    const frame = beat?.frame ?? run?.frames.find(IMPLEMENTATION[id])
    if (!frame) return <p>This step does not run for the current input.</p>
    return <FrameView frame={frame} text={IMPLEMENTATION_TEXT[id]} />
  }

  if (id === 'edge-equal-and-zero') return <EdgeExample />

  if (id === 'input-output' || id === 'expected-answer') {
    const frame = run?.frames[0]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {frame && <Histogram frame={{ heights: frame.heights, i: -1, rect: null }} />}
      {run && <p>Result for the current input: <output>{run.result}</output></p>}
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
