// Scenes for the guided story of Problem 340. Every picture is drawn from the frames of the same run.
import { buildTrace, parseInput } from './algorithm.js'

const SCENE_TEXT = {
  'input-output': 'The function receives a string and a limit k. It returns the length of the longest piece with at most k distinct characters.',
  'window-grow': 'Each step adds the letter at the right edge and updates its count in the map.',
  'window-shrink': 'While the window has more than k distinct letters, the letter at the left edge leaves and its count drops.',
  'window-best': 'Once the window is valid, its length is compared with the best length found so far.',
  'edge-k-zero': 'When k is 0 no letter is allowed, so the function returns 0 before the loop starts. This example uses its own input.',
  'expected-answer': 'When the right edge reaches the last letter, the best length is the answer. The strip marks the window that gives it.',
}

// Frames that belong to each step of the loop. Scenes without a filter show the final state only.
const FRAME_FILTERS = {
  'window-grow': frame => frame.phase === 'expand',
  'window-shrink': frame => frame.phase === 'shrink',
  'window-best': frame => frame.phase === 'best',
}

const CELL = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 36,
  borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', fontWeight: 600,
}

const CHIP = { display: 'inline-block', padding: '2px 8px', margin: '2px 4px 2px 0', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace' }

// One frame of the sliding window: letters, L and R edges, the window in shade, the count map and the best window.
function WindowStrip({ frame }) {
  const chars = [...frame.s]
  if (!chars.length) return <p><em>(empty string)</em></p>
  const hasBest = frame.bestR >= frame.bestL && frame.bestR >= 0
  return <div aria-label="Window strip" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {chars.map((ch, i) => {
        const inWindow = frame.right >= 0 && i >= frame.left && i <= frame.right
        const inBest = hasBest && i >= frame.bestL && i <= frame.bestR
        const marker = [i === frame.left && frame.right >= frame.left ? 'L' : '', i === frame.right ? 'R' : ''].filter(Boolean).join(',')
        return <span key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <small style={{ height: 14, fontWeight: 700 }}>{marker}</small>
          <span style={{
            ...CELL,
            background: inWindow ? 'var(--primary)' : 'var(--surface)',
            color: inWindow ? 'var(--on-primary, #fff)' : 'var(--text)',
            outline: inBest ? '2px solid #22c55e' : 'none',
          }}>{ch}</span>
          <small>{i}</small>
        </span>
      })}
    </div>
    <p>Window: <output>"{frame.window}"</output>. Distinct letters: <output>{frame.distinct}</output>, limit k = {frame.k}.</p>
    <div>
      {frame.counts.length === 0 && <small>count map is empty</small>}
      {frame.counts.map(({ ch, count }) => <span key={ch} style={{ ...CHIP, borderColor: frame.distinct > frame.k ? '#ef4444' : 'var(--border)' }}>'{ch}' {count}</span>)}
    </div>
    <p>Best length so far: <output>{frame.best}</output></p>
  </div>
}

// Shows the state after the last frame, which is the state the run ends in.
function FinalState({ run }) {
  const last = run.frames.at(-1)
  return <>
    <WindowStrip frame={last} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

// Shows each frame of a step as its own small picture, so the action at each line is visible.
function StepFrames({ id, run }) {
  const frames = run.frames.filter(FRAME_FILTERS[id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <WindowStrip frame={frame} />
  </li>)}</ol>
}

// Example with k = 0 is traced here, so the edge scene shows its own run.
const zeroRun = buildTrace(parseInput('{"s":"abc","k":0}'))

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return null

  if (FRAME_FILTERS[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <StepFrames id={id} run={run} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FinalState run={run} />
  </>

  if (id === 'edge-k-zero') return <>
    <p>{SCENE_TEXT[id]}</p>
    <WindowStrip frame={zeroRun.frames.at(-1)} />
    <p>Result for this example: <output>{zeroRun.result}</output></p>
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
