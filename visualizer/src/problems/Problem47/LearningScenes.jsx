// Guided-learning scenes for Problem 47. Every picture is drawn from frames produced by buildTrace,
// so the visual matches the code line that the frame highlights.
import { buildTrace } from './algorithm'

// Scene ids the story stage should list, in order. Phase scenes replay the frames of that phase
// from the user's run; edge scenes use fixed inputs written for this lesson.
export const SCENE_IDS = [
  'sorted-start',
  'skip-used-position',
  'skip-duplicate-copy',
  'choose-position',
  'record-permutation',
  'undo-choice',
  'finish',
  'edge-single-value',
  'edge-all-equal',
  'edge-duplicate-branch',
]

const PHASE_OF_SCENE = {
  'sorted-start': 'init',
  'skip-used-position': 'skip-used',
  'skip-duplicate-copy': 'skip-copy',
  'choose-position': 'choose',
  'record-permutation': 'record',
  'undo-choice': 'unchoose',
  'finish': 'done',
}

const EDGE_INPUTS = {
  'edge-single-value': { values: [7], note: 'One value has one position, so the path fills on the first choice and gives one ordering.' },
  'edge-all-equal': { values: [5, 5, 5], note: 'Every copy is equal, so only the first copy of each depth is ever tried and one ordering is recorded.' },
  'edge-duplicate-branch': { values: [5, 5, 8], note: 'The two 5s share one branch at the top depth, so the orderings starting with 5 are not repeated.' },
}

// Shown on each phase beat. Written for this lesson, not copied from any statement.
const PHASE_NOTE = {
  init: 'Sorting puts equal values next to each other, which is what makes the duplicate check a single comparison with the neighbour.',
  'skip-used': 'A used position is never chosen twice in the same ordering, so the loop moves on.',
  'skip-copy': 'Skipping here removes a repeated branch: the earlier copy will cover the same orderings.',
  choose: 'Choosing marks the position as used and extends the path by one value before going deeper.',
  record: 'A full path is one distinct ordering, so a copy of it is stored once.',
  unchoose: 'Undoing restores the position as free, so the next sibling branch can use it.',
  done: 'The search has tried every allowed branch, so the stored orderings are the full answer.',
}

const BOX = { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 46, padding: '4px 6px', border: '1px solid var(--border)', borderRadius: 6, fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)' }

// The sorted values, one box each. Equal neighbours are dashed; used positions are green; the active one is outlined.
function SortedRow({ run, step }) {
  return <div aria-label="Sorted values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {run.sorted.map((value, i) => {
      const active = step.index === i
      const copy = i > 0 && value === run.sorted[i - 1]
      const used = Boolean(step.used?.[i])
      const pruned = active && step.phase === 'skip-copy'
      return <span key={i} style={{
        ...BOX,
        background: pruned ? '#fee2e2' : used ? '#f0fdf4' : 'var(--surface)',
        color: pruned || used ? '#0f172a' : 'var(--text)',
        borderStyle: copy ? 'dashed' : 'solid',
        outline: active ? '3px solid #f59e0b' : 'none',
      }}>
        <strong>{value}</strong>
        <small>[{i}] {used ? 'used' : 'free'}</small>
        {copy && <small>equal to [{i - 1}]</small>}
      </span>
    })}
  </div>
}

// The path so far, drawn left to right in the order it was chosen.
function PathRow({ step }) {
  return <div aria-label="Current path" style={{ display: 'flex', gap: 6, alignItems: 'center', margin: '8px 0', flexWrap: 'wrap' }}>
    <span>Path:</span>
    {step.path.length === 0
      ? <em>empty</em>
      : step.path.map((value, i) => <span key={`${i}-${value}`} style={{ ...BOX, minWidth: 30, borderColor: '#0ea5e9', background: '#dbeafe', color: '#1e40af', fontWeight: 700 }}>{value}</span>)}
  </div>
}

// The two values the code compares for this frame, when the frame compares any.
function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label}: <output>{String(compare.left.value)}</output> · {compare.right.label}: <output>{String(compare.right.value)}</output>. {compare.verdict}
  </p>
}

// Recorded orderings so far; the newest one is highlighted on its record beat.
function Results({ run, step }) {
  const recorded = run.result.slice(0, step.found)
  if (!recorded.length) return <p><em>No ordering recorded yet.</em></p>
  return <div aria-label="Recorded orderings" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {recorded.map((perm, i) => <span key={i} style={{ fontFamily: 'monospace', padding: '4px 8px', borderRadius: 5, border: '1px solid #86efac', background: step.phase === 'record' && i === recorded.length - 1 ? '#bbf7d0' : '#f0fdf4', color: '#0f172a' }}>[{perm.join(', ')}]</span>)}
  </div>
}

// One picture for every phase scene: the sorted row, the path, the comparison and the results so far.
function StepVisual({ run, step }) {
  return <>
    <SortedRow run={run} step={step} />
    <PathRow step={step} />
    <Comparison compare={step.compare} />
    <Results run={run} step={step} />
  </>
}

// Edge scenes show their fixed run's final frame: the sorted values and all recorded orderings.
function EdgeVisual({ beat }) {
  const { run, step } = beat
  return <>
    <SortedRow run={run} step={step} />
    <Results run={run} step={{ ...step, found: run.result.length, phase: 'done' }} />
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const shown = beat?.run ?? run
  const step = beat?.step
  if (!shown || !step) return <p>{scene?.title ?? ''}</p>
  if (EDGE_INPUTS[scene.id]) return <>
    <p>{EDGE_INPUTS[scene.id].note}</p>
    <EdgeVisual beat={{ run: shown, step }} />
  </>
  return <>
    <p>{step.why}</p>
    <StepVisual run={shown} step={step} />
  </>
}

// Beats for one scene. Phase scenes show at most twelve frames of their phase so the story stays short.
const MAX_BEATS = 12

export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const edge = EDGE_INPUTS[scene.id]
  if (edge) {
    const edgeRun = buildTrace(edge.values)
    return [{ title: scene.title, narration: `${edge.note} The recorded orderings are ${edgeRun.result.length}.`, run: edgeRun, step: edgeRun.frames.at(-1) }]
  }
  const phase = PHASE_OF_SCENE[scene.id]
  if (!phase || !run) return []
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return [{ title: scene.title, narration: 'This operation does not run for the current input.' }]
  return frames.slice(0, MAX_BEATS).map(step => ({
    title: scene.title,
    narration: `${step.message} ${PHASE_NOTE[phase]}`,
    step,
  }))
}
