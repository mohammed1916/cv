// Guided-story scenes for Problem 35. Every picture reads one trace frame, so it matches the code line that
// produced it: the window [lo, hi] and mid come from the frame, and the comparison text comes from frame.compare.
import SearchInsertPositionScene from './SearchInsertPositionScene'

const LINE_NOTE = {
  init: 'Line 2: lo and hi start at the ends of the list.',
  calc_mid: 'Line 4: mid is the floor of the average of lo and hi.',
  found: 'Line 5: nums[mid] equals the target, so the function returns mid.',
  update_left: 'Line 6: nums[mid] is smaller, so lo moves to mid + 1.',
  update_right: 'Line 7: nums[mid] is larger, so hi moves to mid - 1.',
  done: 'Line 8: the window is empty, so the function returns lo.',
}

// The comparison behind the current line, read from frame.compare. Frames without a comparison show nothing extra.
function Decision({ step }) {
  if (!step.compare) return null
  const { left, right, op, verdict } = step.compare
  return <p aria-label="Comparison" style={{ margin: 0 }}>
    <strong>{left.label} {op} {right.label}</strong>: {left.value} {op} {right.value}. {verdict}
  </p>
}

export default function SearchInsertPositionLearningScene({ run, step }) {
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <SearchInsertPositionScene run={run} step={step} />
    <Decision step={step} />
    {LINE_NOTE[step.phase] && <p style={{ margin: 0, fontSize: 12 }}>{LINE_NOTE[step.phase]}</p>}
  </div>
}
