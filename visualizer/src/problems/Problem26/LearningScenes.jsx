// Guided-story scenes for Problem 26. Each picture is read from one frame of the same run the walkthrough uses:
// the array in place (arr), the scan index (i), the write slot (k), and the comparison (compare) when the frame has one.
// Every state is also written as text, so the picture is not the only carrier of the meaning.

const cell = (state) => ({
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 40, padding: '4px 6px',
  borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace',
  background: state === 'hot' ? 'var(--primary)' : state === 'kept' ? '#dcfce7' : 'var(--surface)',
  color: state === 'hot' ? 'var(--on-primary, #fff)' : 'var(--text)',
  fontWeight: state === 'hot' ? 700 : 400,
})

function ArrayStrip({ frame }) {
  const finished = frame.phase === 'done'
  return <div aria-label="Array in place" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {frame.arr.map((value, index) => {
      const marks = []
      if (index === frame.i) marks.push('i')
      if (!finished && index === frame.k) marks.push('k')
      const state = index === frame.i || (frame.compare && index === frame.k - 1) ? 'hot' : index < frame.k ? 'kept' : 'idle'
      return <span key={index} style={cell(state)}>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
        <span>{value}</span>
        <small style={{ fontWeight: 700, color: 'var(--primary)', minHeight: 14 }}>{marks.join(' ')}</small>
      </span>
    })}
  </div>
}

function CompareCard({ frame }) {
  const { compare } = frame
  if (!compare) return null
  return <section aria-label="Comparison" style={{ margin: '8px 0' }}>
    <p><output>{compare.left.label} = {compare.left.value}</output> {compare.op} <output>{compare.right.label} = {compare.right.value}</output></p>
    <p>{compare.verdict}</p>
  </section>
}

// Picks the scene's text from the frame's phase, so each scene says what the code line does at that point.
const CAPTIONS = {
  init: 'Start: nums[0] is kept, so k = 1.',
  loop: 'Visit the next index i.',
  compare: 'Compare nums[i] with the last kept value nums[k - 1].',
  write: 'New value: copy it into the write slot nums[k].',
  increment: 'Advance k, because slot k - 1 is now kept.',
  skip: 'Equal to the last kept value: leave k unchanged.',
  done: 'Return k. The first k entries are the unique values.',
}

export default function LearningScenes({ run, step }) {
  const frame = step ?? run?.frames?.[0]
  if (!frame) return null
  return <div className="guided-learning__scene" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <p><strong>{CAPTIONS[frame.phase] ?? frame.message}</strong></p>
    <ArrayStrip frame={frame} />
    <CompareCard frame={frame} />
    <p>Kept zone: indices 0 to {frame.k - 1} (k = {frame.k}).</p>
  </div>
}
