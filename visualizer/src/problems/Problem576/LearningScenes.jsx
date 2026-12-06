// Scenes for the guided story. Pictures are drawn from the same trace the walkthrough uses.
import { phases } from './algorithm'

const PHASE_LABEL = Object.fromEntries(phases.map(phase => [phase.id, phase.label]))

// Scene ids that stand for a trace phase. Any id not listed here is matched against the phase ids directly.
const SCENE_PHASE = {
  'problem-start': 'init',
  'start': 'init',
  'outside': 'bounds',
  'no-moves': 'move_check',
  'memo-hit': 'memo_hit',
  'try-direction': 'explore',
  'add-branch': 'accumulate',
  'store': 'memoize',
  'answer': 'result',
}

const BASE_NOTE = {
  init: 'The memo starts empty, so every state is solved at most once.',
  bounds: 'Leaving the grid is the only way a sequence is counted, so this call stops without trying more moves.',
  move_check: 'Only the ball being outside the grid counts, so a branch with no moves left and still inside adds nothing.',
  memo_hit: 'Reusing the stored count keeps the work to one visit per state.',
  explore: 'The four directions are tried in a fixed order, and each one uses one move.',
  accumulate: 'Each direction adds its own count, so the total is the sum over the four branches.',
  memoize: 'Storing the reduced value means every later visit to this state gets the same answer.',
  result: 'The count from the start cell is the number of move sequences that leave the grid.',
}

// Frames of one phase, as beats. Each beat carries its own frame, so the scene draws that exact step.
function beatsFor(run, phase, title) {
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({
      title: title ?? PHASE_LABEL[phase] ?? phase,
      narration: `${frame.why} ${BASE_NOTE[phase] ?? ''}`.trim(),
      frame,
    }))
}

// Learning beats for one scene. Each beat is { title, narration, frame }, where frame is a real trace frame.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (!run) return []
  const phase = SCENE_PHASE[scene.id] ?? (PHASE_LABEL[scene.id] ? scene.id : null)
  if (phase) {
    const beats = beatsFor(run, phase, scene.title)
    if (beats.length) return beats
    return [{ title: scene.title, narration: `This input never reaches the ${PHASE_LABEL[phase] ?? phase} step.` }]
  }
  return [{ title: scene.title, narration: `${scene.title}.` }]
}

const CELL = 36

// Grid with the current cell, the cell being tried, and the start. Moves out of the grid show as the exit ring.
export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  const frame = beat?.frame ?? null
  if (!run) return <p>Enter valid input to see this scene.</p>
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>

  const { m, n, startRow, startColumn } = run.input
  const current = frame.r == null ? null : [frame.r, frame.c]
  const next = frame.next ?? null
  const exits = frame.phase === 'bounds'

  return <>
    <p>
      Current call: <code>({frame.r ?? '-'}, {frame.c ?? '-'})</code> with <code>{frame.moves ?? '-'}</code> moves left.
      {frame.value !== null && frame.value !== undefined && <> Value: <strong>{frame.value}</strong>.</>}
      {frame.memoHit && <> Memo hit.</>}
    </p>
    <div role="img" aria-label={`Grid ${m} by ${n}`} style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, ${CELL}px)`, gap: 3, width: 'max-content' }}>
      {Array.from({ length: m }, (_, r) => Array.from({ length: n }, (_, c) => {
        const isCurrent = current && current[0] === r && current[1] === c
        const isNext = next && next[0] === r && next[1] === c && !exits
        const isStart = r === startRow && c === startColumn
        const background = isCurrent ? 'color-mix(in srgb, #38bdf8 30%, var(--surface2))' : 'var(--surface2)'
        const border = isNext ? '2px solid #f59e0b' : isStart ? '2px double var(--text-muted)' : '1px solid var(--border)'
        return <div key={`${r}-${c}`} style={{ width: CELL, height: CELL, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontSize: 11, color: 'var(--text)', background, border, boxSizing: 'border-box', borderRadius: 4 }}>
          {r},{c}
        </div>
      }))}
    </div>
    {next && <p>Next cell: <code>({next[0]}, {next[1]})</code>{exits && ' is outside the grid, so this move ends the sequence.'}</p>}
    {frame.total !== null && frame.total !== undefined && frame.phase !== 'init' && <p>Running total: <strong>{frame.total}</strong></p>}
    {frame.memoSize !== undefined && <p>Stored states: <strong>{frame.memoSize}</strong></p>}
    {frame.compare && <p role="status">{frame.compare.verdict}</p>}
  </>
}
