// Guided-story scenes for Problem 81. Every picture is drawn from frames of the same run the walkthrough narrates.
import { parseInput, buildTrace } from './algorithm.js'

// Used only when the learner's own input never reaches a phase, so every scene still has a picture to show.
const DEFAULT_SAMPLE = '{"nums":[4,5,6,1,2,4],"target":2}'
// Two equal ends around an equal middle force the duplicate shrink twice before the pivot can be seen.
const DUPLICATE_SAMPLE = '{"nums":[2,2,2,0,2,2],"target":0}'

const TEXT_SCENES = {
  'input-output': 'The input is an object with nums and target. nums is a non-decreasing array that was rotated at one unknown pivot and may repeat values. The output is true when the target appears in nums, and false otherwise.',
  'expected-answer': 'The answer only asks whether the target is present. Its position does not matter, so the search may discard any part of the array that cannot contain the target.',
}

const FILTERS = {
  'impl-window': frame => frame.phase === 'check_loop',
  'impl-mid': frame => frame.phase === 'calc_mid',
  'impl-sorted': frame => frame.phase === 'left_sorted' || frame.phase === 'right_sorted',
  'impl-move': frame => frame.phase === 'move_lo' || frame.phase === 'move_hi',
  'impl-duplicates': frame => frame.phase === 'handle_duplicates',
  'impl-found': frame => frame.phase === 'found',
  'impl-not-found': frame => frame.phase === 'not_found',
}

// This sample reaches every phase, including a right-half move and an empty window.
const ABSENT_SAMPLE = '{"nums":[5,6,0,1,3,4],"target":2}'

const SAMPLE_FOR = {
  'impl-duplicates': DUPLICATE_SAMPLE,
  'impl-move': ABSENT_SAMPLE,
  'impl-not-found': ABSENT_SAMPLE,
}

const IMPLEMENTATION_TEXT = {
  'impl-window': 'The loop keeps going while lo is at most hi. That check means at least one value is still unchecked.',
  'impl-mid': 'The midpoint is computed from lo and hi, and its value is compared with the target. A match ends the search immediately.',
  'impl-sorted': 'Comparing nums[lo] with nums[mid] shows which half is in order. Only that sorted half can be used to rule the target in or out.',
  'impl-move': 'The target is checked against the sorted half. If it lies inside that half, the window moves to that half; otherwise it moves to the other side.',
  'impl-duplicates': 'When nums[lo], nums[mid] and nums[hi] are equal, the ends hide which half is sorted. Dropping one value from each end is the only safe step.',
  'impl-found': 'nums[mid] equals the target, so the function returns true and stops.',
  'impl-not-found': 'lo has moved past hi, so the window is empty and the function returns false.',
}

// The window of the current frame: lo, mid and hi pointers, the sorted half, and dropped duplicate ends.
function Window({ frame }) {
  const { nums, lo, hi, mid, phase, sortedHalf, compare } = frame
  const dropped = phase === 'handle_duplicates' ? [lo - 1, hi + 1] : []
  return <figure aria-label="Rotated array window" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {nums.map((value, index) => {
        const inWindow = index >= lo && index <= hi
        const isMid = index === mid
        const isDropped = dropped.includes(index)
        const inSorted = Boolean(sortedHalf) && mid >= 0 && (sortedHalf === 'left' ? index >= lo && index <= mid : index >= mid && index <= hi)
        const tag = [index === lo ? 'lo' : '', isMid ? 'mid' : '', index === hi ? 'hi' : ''].filter(Boolean).join(' ')
        const cellStyle = {
          minWidth: 36, textAlign: 'center', fontFamily: 'monospace', fontWeight: 700, padding: '6px 4px', borderRadius: 6,
          border: isMid ? '3px solid var(--primary)' : isDropped ? '2px dashed var(--text-muted, #888)' : '1px solid var(--border)',
          background: isMid ? 'var(--primary)' : inSorted ? 'var(--surface2)' : 'var(--surface)',
          color: isMid ? 'var(--on-primary, #fff)' : 'var(--text)',
          opacity: inWindow || isDropped ? 1 : 0.4,
          textDecoration: isDropped ? 'line-through' : 'none',
        }
        return <span key={index} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
          <small style={{ minHeight: 14 }}>{tag}</small>
          <span style={cellStyle}>{value}</span>
          <small>{index}</small>
        </span>
      })}
    </div>
    {sortedHalf && mid >= 0 && <figcaption>{sortedHalf === 'left' ? `Left half [${lo}..${mid}] is in order.` : `Right half [${mid}..${hi}] is in order.`}</figcaption>}
    {phase === 'handle_duplicates' && <figcaption>Dashed cells were dropped from the ends.</figcaption>}
    {compare && <p><strong>{compare.left.label}</strong> {compare.op} <strong>{compare.right.label}</strong>: {compare.verdict}</p>}
  </figure>
}

// Frames for one scene: the learner's own run when it reaches the phase, otherwise an authored sample.
function framesFor(id, run) {
  const test = FILTERS[id]
  const own = run?.frames?.filter(test) ?? []
  if (own.length) return own
  const sample = buildTrace(parseInput(SAMPLE_FOR[id] ?? DEFAULT_SAMPLE))
  return sample.frames.filter(test)
}

export function getLearningSteps({ scene, run }) {
  if (TEXT_SCENES[scene.id]) return [{ title: scene.title, narration: TEXT_SCENES[scene.id] }]
  if (!FILTERS[scene.id]) return []
  if (!run) return []
  return framesFor(scene.id, run).map(frame => ({
    title: scene.title,
    narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
    frame,
  }))
}

export default function LearningScenes({ scene, run }) {
  if (TEXT_SCENES[scene.id]) return <p>{TEXT_SCENES[scene.id]}</p>
  if (!FILTERS[scene.id]) return null
  const frames = framesFor(scene.id, run)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <div>
    {frames.map((frame, index) => <div key={index} style={{ marginBottom: 8 }}>
      <Window frame={frame} />
      <p>{frame.message}</p>
    </div>)}
  </div>
}
