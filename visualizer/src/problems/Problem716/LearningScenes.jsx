// Scenes for the guided story. Every picture and sentence comes from the real trace frames built by
// buildTrace in algorithm.js, so the stack drawn always matches the code line being explained.
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'

const TITLES = {
  start: () => 'An empty stack',
  push: frame => `Push ${frame.op?.value ?? frame.stack.at(-1)}`,
  pop: frame => `Pop returns ${frame.result}`,
  top: frame => `Read the top: ${frame.result}`,
  peekMax: frame => `Largest value: ${frame.result}`,
  popMax: frame => `Remove the largest: ${frame.result}`,
  done: () => 'All operations finished',
}

// Extra causal sentence for the two max operations, the part a plain stack cannot do.
function reasonFor(frame) {
  if (frame.phase === 'popMax' && frame.before) {
    const ties = frame.before.filter(v => v === frame.result).length
    const tieNote = ties > 1
      ? ` There were ${ties} copies of ${frame.result}; the one nearest the top goes, so older copies stay where they were.`
      : ''
    return `Values above index ${frame.index} slide down one place, but their order does not change.${tieNote}`
  }
  if (frame.phase === 'peekMax') return 'This simple version scans every entry, so the cost grows with the stack size.'
  return ''
}

// One beat per trace frame: start, each operation in order, then the finished result list.
export function getLearningSteps({ scene, run } = {}) {
  if (!run?.frames?.length) return []
  return run.frames.map((frame, index) => {
    const title = (TITLES[frame.phase] ?? (() => frame.phase))(frame)
    const narration = [frame.message, frame.why, reasonFor(frame)].filter(Boolean).join(' ')
    return { title, narration, frame, scene, index }
  })
}

export default function LearningScenes({ beat, run }) {
  const frame = beat?.frame ?? run?.frames?.[run.frames.length - 1]
  if (!frame) return <p role="status">Enter valid input to see this scene.</p>
  const showBefore = frame.before && (frame.phase === 'popMax' || frame.phase === 'pop')
  const results = frame.phase === 'done' ? run?.result : frame.results
  return <>
    {showBefore && <StackLane title="Before (bottom to top)" items={frame.before.map(String)}
      note={frame.phase === 'popMax' ? `largest, most recent at index ${frame.index}` : 'top leaves'} />}
    <StackLane title={showBefore ? 'After (bottom to top)' : 'Stack (bottom to top)'} items={frame.stack.map(String)} />
    {frame.result !== null && frame.result !== undefined && <output aria-label="Returned value">Returned: {frame.result}</output>}
    {results?.length > 0 && <p aria-label="Results so far">Results: [{results.map(v => v === null ? 'null' : v).join(', ')}]</p>}
    <p role="status">{beat?.narration ?? frame.message}</p>
  </>
}
