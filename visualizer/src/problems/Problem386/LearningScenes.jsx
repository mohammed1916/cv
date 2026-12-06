// Guided-story scenes for Problem 386. Every picture is drawn from the frames of the same run the walkthrough uses.

const CELL = {
  display: 'inline-block', minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px',
  borderRadius: 6, border: '1px solid var(--border)', margin: 2, background: 'var(--surface)', color: 'var(--text)',
}
const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const CUT = { opacity: 0.5, textDecoration: 'line-through', background: 'var(--surface)' }

export const SCENES = [
  { id: 'impl-start', title: 'Start the walks' },
  { id: 'impl-visit', title: 'Record a number' },
  { id: 'impl-descend', title: 'Try the next digit' },
  { id: 'impl-break', title: 'Stop the digit loop' },
  { id: 'impl-complete', title: 'Finished result' },
  { id: 'why-prefix-order', title: 'Why prefix order works' },
]

const SCENE_TEXT = {
  'why-prefix-order': 'A number is written before any number that extends it. So 1 comes before 10, 10 before 100, and every 1-prefixed number comes before 2. Walking each prefix depth-first produces dictionary order without ever converting numbers to strings.',
}

const FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-visit': frame => frame.phase === 'visit',
  'impl-descend': frame => frame.phase === 'descend',
  'impl-break': frame => frame.phase === 'break',
  'impl-complete': frame => frame.phase === 'complete',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'The outer loop tries roots 1 to 9. A root above n means there are no more walks, so the loop stops.',
  'impl-visit': 'Each visited number is appended to the result before its children are tried.',
  'impl-descend': 'The loop appends a digit to the current number. If the result is within n, that child is visited next.',
  'impl-break': 'The child is greater than n. Larger digits would be larger still, so this level of the loop ends.',
  'impl-complete': 'Every root has been walked, so the result list is complete and already in order.',
}

// Chips for the result so far. The newest value is outlined; other values are plain.
function ResultChips({ result, newest }) {
  if (!result.length) return <p><em>Nothing recorded yet.</em></p>
  return <div aria-label="Result so far" style={{ margin: '8px 0' }}>
    {result.map((value, index) => <span key={index} style={value === newest ? { ...CELL, ...HOT } : CELL}>{value}</span>)}
  </div>
}

// The ten children of a prefix, each drawn as taken, cut by n, next to try, or not yet tried.
function ChildRow({ prefix, n, next, taken }) {
  return <div aria-label={`Children of ${prefix}`} style={{ margin: '8px 0' }}>
    {Array.from({ length: 10 }, (_, digit) => {
      const value = prefix * 10 + digit
      let style = CELL
      if (value > n) style = { ...CELL, ...CUT }
      else if (value === next) style = { ...CELL, ...HOT }
      else if (taken.includes(value)) style = { ...CELL, background: 'var(--surface2, var(--surface))', fontWeight: 700 }
      return <span key={digit} style={style}>{value}</span>
    })}
  </div>
}

function Scene({ scene, run }) {
  if (scene.id === 'why-prefix-order') return <p>{SCENE_TEXT[scene.id]}</p>
  const frame = run.frames.filter(FILTERS[scene.id] ?? (() => false)).at(-1) ?? run.frames.at(-1)
  const result = frame.result ?? []
  const n = frame.n
  return <>
    <p>{IMPLEMENTATION_TEXT[scene.id]}</p>
    <ResultChips result={result} newest={frame.phase === 'visit' ? frame.num : null} />
    {frame.num !== null && frame.phase !== 'init' && frame.phase !== 'complete' && frame.phase !== 'start' &&
      <ChildRow prefix={frame.num} n={n} next={frame.child} taken={result} />}
    {frame.compare && <p><small>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}: {frame.compare.verdict}</small></p>}
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (SCENE_TEXT[scene.id]) return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
  const filter = FILTERS[scene.id]
  if (!filter) return []
  return run.frames.filter(filter).map(frame => ({
    title: scene.title,
    narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
    frame,
  }))
}

export default function LearningScenes({ scene, run }) {
  if (!run) return null
  return <Scene scene={scene} run={run} />
}
