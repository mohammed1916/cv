// Scenes for the guided story. Every board is drawn from the real trace frames of the current run.
import { buildTrace } from './algorithm.js'

// Scene list. Implementation scenes take one beat per trace frame of their phase.
export const LEARNING_SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'rule-same-colour', title: 'Only equal neighbours glue' },
  { id: 'impl-init', title: 'Setup' },
  { id: 'impl-enter', title: 'Enter a state' },
  { id: 'impl-base', title: 'Empty range' },
  { id: 'impl-memo', title: 'Reuse a stored answer' },
  { id: 'impl-take', title: 'Remove the front group' },
  { id: 'impl-split', title: 'Merge with a match' },
  { id: 'impl-best', title: 'Store the best' },
  { id: 'impl-done', title: 'Total points' },
]

const IMPLEMENTATION_PHASE = {
  'impl-init': 'init',
  'impl-enter': 'enter',
  'impl-base': 'base',
  'impl-memo': 'memo_hit',
  'impl-take': 'take',
  'impl-split': 'split',
  'impl-best': 'best',
  'impl-done': 'done',
}

const HUES = ['#fca5a5', '#fdba74', '#fde047', '#86efac', '#7dd3fc', '#c4b5fd', '#f9a8d4', '#a8a29e']
const TEXT = {
  'input-output': 'A row of coloured boxes goes in as a list of positive numbers. The answer is the most points you can collect by removing every box, where a run of k equal boxes scores k times k.',
  'rule-same-colour': 'Only boxes that touch and share a colour can be removed together. Boxes of the same colour separated by a different colour can still be joined later, once the boxes between them are gone.',
}

// Returns the beats for one scene. Implementation scenes map each matching trace frame to a beat.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (phase) {
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({
        title: scene.title,
        narration: `${frame.why ?? ''} ${frame.message ?? ''}`.trim(),
        frame,
      }))
  }
  if (scene.id === 'input-output' || scene.id === 'rule-same-colour') {
    return [{ title: scene.title, narration: TEXT[scene.id] }]
  }
  return [{ title: scene.title, narration: scene.title }]
}

function Row({ boxes, range, k }) {
  const [lo, hi] = range ?? [null, null]
  const colourOf = value => HUES[(value - 1) % HUES.length]
  return (
    <div role="img" aria-label="Box row" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'flex-end' }}>
      {k > 0 && lo !== null && (
        <span title="Boxes already glued on the left" style={{ display: 'flex', gap: 3, padding: 4, border: '1px dashed var(--border)', borderRadius: 6 }}>
          {Array.from({ length: k }).map((_, index) => <i key={index} style={{ width: 14, height: 14, borderRadius: 3, background: colourOf(boxes[lo]) }} />)}
        </span>
      )}
      {boxes.map((value, index) => {
        const inRange = lo !== null && index >= lo && index <= hi
        return (
          <div key={index} style={{ minWidth: 36, padding: '6px 8px', borderRadius: 6, textAlign: 'center', color: '#111827', background: colourOf(value), opacity: inRange || lo === null ? 1 : 0.4, border: index === lo ? '2px solid #1d4ed8' : '2px solid transparent' }}>
            <strong>{value}</strong>
            <div style={{ fontSize: 10, color: '#374151' }}>{index}</div>
          </div>
        )
      })}
    </div>
  )
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame
  if (!frame) {
    if (scene.id === 'input-output') return <p>Input: <code>[{run.input.join(', ')}]</code>, output: <strong>{run.result}</strong></p>
    return <p role="status">{beat?.narration ?? TEXT[scene.id] ?? scene.title}</p>
  }
  const memoCount = frame.memoList?.length ?? 0
  return (
    <>
      <Row boxes={frame.boxes} range={frame.range} k={frame.k ?? 0} />
      {frame.range && <p>Sub-row: boxes {frame.range[0]} to {frame.range[1]}, with k = {frame.k ?? 0} attached.</p>}
      {frame.memoHit && <p role="status">Stored answer for ({frame.memoHit}): <strong>{frame.candidate}</strong></p>}
      {frame.compare && <p role="status">{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label.toLowerCase()} {frame.compare.right.value}. {frame.compare.verdict}</p>}
      {frame.candidate !== null && frame.candidate !== undefined && !frame.memoHit && <p>Best so far: <strong>{frame.candidate}</strong></p>}
      {frame.result !== null && frame.result !== undefined && <p>Total points: <strong>{frame.result}</strong></p>}
      <p>States solved so far: {memoCount}</p>
    </>
  )
}
