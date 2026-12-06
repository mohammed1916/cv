// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// The array is redrawn from each frame's own copy of nums, so the picture matches the code line being read.

export const SCENE_TEXT = {
  'input-output': 'The input is the array and k. The output is the same array object, changed in place, with its items moved k places to the right.',
  'expected-answer': 'Check the final array. Every item should sit k places to the right of where it started, wrapping around the ends.',
  'intuition-wrap': 'Rotating right by k sends the last k items to the front, in their original order. Reversing the whole array gives the right items at the front, but each block is backwards.',
  'impl-start': 'Reduce k modulo n first. A full lap of n items changes nothing, so only k mod n matters. If that is zero, the function returns at once.',
  'impl-reverse-all': 'Reverse the whole array with two pointers. Each swap exchanges the outer pair and moves both pointers inward.',
  'impl-reverse-head': 'Reverse the first k items. They were backwards after the whole-array reversal, so this puts them back in order.',
  'impl-reverse-tail': 'Reverse the remaining n - k items. This block was also backwards, so this puts it back in order.',
  'impl-done': 'All three reversals are finished, so the array is rotated right by k steps, in place.',
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init' || (frame.phase === 'done' && frame.activeLine === 3),
  'impl-reverse-all': frame => frame.phase === 'reverse-all',
  'impl-reverse-head': frame => frame.phase === 'reverse-head',
  'impl-reverse-tail': frame => frame.phase === 'reverse-tail',
  'impl-done': frame => frame.phase === 'done' && frame.activeLine !== 3,
}

const CELL = {
  base: { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  inRange: { background: 'color-mix(in srgb, var(--primary) 18%, var(--surface))', color: 'var(--text)' },
  swap: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// One row of the array. Shaded cells are the reversal range; the two pointers are the swapped pair.
function ArrayRow({ frame, label }) {
  const nums = frame.nums
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const inRange = frame.segLo >= 0 && index >= frame.segLo && index <= frame.segHi
      const hot = index === frame.lo || index === frame.hi
      const style = hot ? CELL.swap : inRange ? CELL.inRange : CELL.plain
      return <span key={index} style={{ ...CELL.base, ...style }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
      </span>
    })}
  </div>
}

// Each frame of the chosen phase, shown with its array state and the reason for it.
function ReversalSteps({ frames, empty }) {
  if (!frames.length) return <p>{empty}</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <ArrayRow frame={frame} label={`Array after step ${index + 1}`} />
    {frame.compare && <p><small>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label.toLowerCase()} {frame.compare.right.value}: {frame.compare.verdict}</small></p>}
  </li>)}</ol>
}

// The start scene shows n, k and the effective k, which is the first thing the code computes.
function StartSummary({ run }) {
  return <p>
    n = {run.frames[0]?.n ?? run.input.nums.length}, k = {run.input.k}, so k mod n = <output>{run.frames[0]?.effectiveK ?? run.input.k}</output>.
    {run.frames[0]?.effectiveK === 0 ? ' Nothing moves.' : ''}
  </p>
}

// Shows the array before and after, with the last effective k items marked as the ones that wrap to the front.
function WrapPicture({ run }) {
  const before = run.input.nums
  const after = run.result ?? before
  const eff = run.frames[0]?.effectiveK ?? 0
  const n = before.length
  const cell = (value, index, marked) => <span key={index} style={{ ...CELL.base, ...(marked ? CELL.swap : CELL.plain) }}>
    <span>{value}</span>
    <small style={{ fontSize: '0.7em' }}>{index}</small>
  </span>
  return <>
    <div aria-label="Array before" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
      <span>Before:</span>{before.map((value, index) => cell(value, index, index >= n - eff))}
    </div>
    <div aria-label="Array after" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
      <span>After:</span>{after.map((value, index) => cell(value, index, index < eff))}
    </div>
    <p><small>Highlighted items are the last {eff} before the rotation and the first {eff} after it.</small></p>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: frame.why, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (id === 'impl-start') return <>
      <p>{SCENE_TEXT[id]}</p>
      <StartSummary run={run} />
      <ReversalSteps frames={frames} empty="This step does not run for the current input." />
    </>
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <ReversalSteps frames={frames} empty={run.frames[0]?.effectiveK === 0 ? 'k mod n is 0, so this reversal is skipped.' : 'This step does not run for the current input.'} />
    </>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <WrapPicture run={run} />
  </>

  if (id === 'intuition-wrap') return <>
    <p>{SCENE_TEXT[id]}</p>
    <WrapPicture run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
