// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows the frames of one code step: sort, take the next interval, compare, append, extend, return.

const SCENE_PHASE = {
  'input-order': 'init',
  'sort-by-start': 'sorted',
  'take-next': 'eval',
  'compare-last-end': 'check',
  'append-block': 'append',
  'extend-block': 'merge',
  'return-result': 'done',
}

const SCENE_TEXT = {
  'input-order': 'The intervals arrive in the order the input gives them. That order says nothing about which intervals touch, so checking them as they are would mean comparing many pairs.',
  'sort-by-start': 'Sorting by start moves intervals that can overlap next to each other. The loop walks this sorted list, and the merged list starts empty.',
  'take-next': 'The loop takes the next interval in sorted order. Its start is at least as large as every earlier start, so it can only reach back to the most recent merged block.',
  'compare-last-end': 'The condition compares the last merged end with this start. If the last end is smaller, a gap separates them. If the start is equal or smaller, the closed intervals share a point or overlap.',
  'append-block': 'With a gap before this interval, no merged block can reach it. The interval is appended as a new block, and later intervals will be checked against it.',
  'extend-block': 'The last merged block and this interval touch or overlap, so the block grows. Its end becomes the larger of the two ends, which also covers an interval that sits inside the block.',
  'return-result': 'Every interval has been appended or merged into the last block. The merged list is the answer, in increasing order of start.',
}

const TONE = {
  plain: { background: '#e0f2fe', borderColor: '#0ea5e9', color: '#0c4a6e' },
  done: { background: '#e0f2fe', borderColor: '#0ea5e9', color: '#0c4a6e', opacity: 0.5 },
  current: { background: '#fde68a', borderColor: '#b45309', color: '#78350f', boxShadow: '0 0 0 2px #fbbf24' },
  merged: { background: '#dcfce7', borderColor: '#16a34a', color: '#14532d' },
  watch: { background: '#ddd6fe', borderColor: '#7c3aed', color: '#4c1d95', boxShadow: '0 0 0 2px #a78bfa' },
  changed: { background: '#86efac', borderColor: '#15803d', color: '#0f172a', boxShadow: '0 0 0 2px #22c55e' },
}

const HEADING = { margin: '0 0 4px', fontSize: 12 }
const ROW = { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }
const INDEX = { width: 30, fontSize: 11, fontFamily: 'monospace', color: 'var(--text-muted)', textAlign: 'right' }
const LANE = { position: 'relative', flex: 1, height: 26, background: 'var(--surface)', borderRadius: 4, overflow: 'hidden' }

// The number line spans every interval shown in this step, so positions stay comparable across scenes.
function domainFor(run, frame) {
  const pairs = [...run.input, ...frame.ordered, ...frame.merged]
  if (frame.current) pairs.push(frame.current)
  const min = Math.min(...pairs.map(pair => pair[0]))
  const max = Math.max(...pairs.map(pair => pair[1]))
  return { min, span: Math.max(max - min, 1) }
}

function Bar({ pair, domain, tone = 'plain' }) {
  const left = ((pair[0] - domain.min) / domain.span) * 100
  const width = Math.max(((pair[1] - pair[0]) / domain.span) * 100, 6)
  return <div style={{
    position: 'absolute', top: 3, height: 20, left: `${left}%`, width: `${width}%`, boxSizing: 'border-box',
    borderRadius: 4, border: '1px solid', fontSize: 11, fontWeight: 700, fontFamily: 'monospace',
    display: 'flex', alignItems: 'center', padding: '0 6px', whiteSpace: 'nowrap', overflow: 'hidden',
    ...TONE[tone],
  }}>[{pair[0]}, {pair[1]}]</div>
}

// One row per interval, in the order given. The current row is highlighted and earlier rows fade.
function Lane({ title, rows, domain, currentIndex = -1, doneBefore = -1 }) {
  return <section aria-label={title}>
    <h4 style={HEADING}>{title}</h4>
    {rows.map((pair, index) => {
      const tone = index === currentIndex ? 'current' : index < doneBefore ? 'done' : 'plain'
      return <div key={`${index}-${pair.join(',')}`} style={ROW}>
        <span style={INDEX}>{index}</span>
        <div style={LANE}><Bar pair={pair} domain={domain} tone={tone} /></div>
      </div>
    })}
  </section>
}

// The merged list. One row is highlighted when a step changes it.
function MergedList({ merged, domain, highlight = -1, highlightTone = 'changed' }) {
  return <section aria-label="Merged list">
    <h4 style={HEADING}>Merged so far ({merged.length})</h4>
    {merged.length === 0 ? <p style={{ margin: 0, fontSize: 12 }}><em>empty</em></p>
      : merged.map((pair, index) => <div key={`${index}-${pair.join(',')}`} style={ROW}>
        <span style={INDEX}>M{index}</span>
        <div style={LANE}><Bar pair={pair} domain={domain} tone={index === highlight ? highlightTone : 'merged'} /></div>
      </div>)}
  </section>
}

function InputOrderScene({ frame, domain }) {
  return <>
    <Lane title="Input order" rows={frame.ordered} domain={domain} />
    <MergedList merged={frame.merged} domain={domain} />
  </>
}

function SortScene({ run, frame, domain }) {
  const before = run.frames.find(item => item.phase === 'init')?.ordered ?? frame.ordered
  return <>
    <Lane title="Before sort" rows={before} domain={domain} />
    <Lane title="After sort by start" rows={frame.ordered} domain={domain} />
    <MergedList merged={frame.merged} domain={domain} />
  </>
}

function TakeNextScene({ frame, domain }) {
  const current = frame.current
  return <>
    <Lane title="Sorted intervals" rows={frame.ordered} domain={domain} currentIndex={frame.index} doneBefore={frame.index} />
    <p style={{ margin: 0, fontSize: 13 }}>Reading interval {frame.index + 1}: [{current[0]}, {current[1]}].</p>
    <MergedList merged={frame.merged} domain={domain} />
  </>
}

function CompareScene({ frame, domain }) {
  const last = frame.merged.length - 1
  const { compare } = frame
  return <>
    <Lane title="Sorted intervals" rows={frame.ordered} domain={domain} currentIndex={frame.index} doneBefore={frame.index} />
    <MergedList merged={frame.merged} domain={domain} highlight={last} highlightTone="watch" />
    {compare
      ? <p role="status" style={{ margin: 0, fontSize: 13 }}>
        {compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}: {compare.verdict}
      </p>
      : <p role="status" style={{ margin: 0, fontSize: 13 }}>The merged list is empty, so there is nothing to compare with yet.</p>}
  </>
}

function AppendScene({ frame, domain }) {
  const last = frame.merged.length - 1
  return <>
    <Lane title="Sorted intervals" rows={frame.ordered} domain={domain} currentIndex={frame.index} doneBefore={frame.index} />
    <MergedList merged={frame.merged} domain={domain} highlight={last} highlightTone="changed" />
    <p role="status" style={{ margin: 0, fontSize: 13 }}>New block [{frame.current[0]}, {frame.current[1]}] is added at the end of the merged list.</p>
  </>
}

function ExtendScene({ frame, domain }) {
  const last = frame.merged.length - 1
  const newEnd = frame.merged[last][1]
  return <>
    <Lane title="Sorted intervals" rows={frame.ordered} domain={domain} currentIndex={frame.index} doneBefore={frame.index} />
    <MergedList merged={frame.merged} domain={domain} highlight={last} highlightTone="changed" />
    <p role="status" style={{ margin: 0, fontSize: 13 }}>Last end becomes max({frame.lastEnd}, {frame.current[1]}) = {newEnd}.</p>
  </>
}

function ReturnScene({ frame, domain }) {
  return <>
    <Lane title="Sorted intervals" rows={frame.ordered} domain={domain} doneBefore={frame.ordered.length} />
    <MergedList merged={frame.merged} domain={domain} />
    <p role="status" style={{ margin: 0, fontSize: 13 }}>Return {frame.merged.length} merged block(s).</p>
  </>
}

const SCENES = {
  'input-order': InputOrderScene,
  'sort-by-start': SortScene,
  'take-next': TakeNextScene,
  'compare-last-end': CompareScene,
  'append-block': AppendScene,
  'extend-block': ExtendScene,
  'return-result': ReturnScene,
}

// Returns one beat per trace frame of the scene's phase, so each beat shows one real state.
export function getLearningSteps({ scene, run }) {
  if (!run?.frames) return []
  const phase = SCENE_PHASE[scene.id]
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
}

export default function MergeIntervalsLearningScene({ scene, beat, run }) {
  const frame = beat?.frame
  const Scene = SCENES[scene.id]
  if (!run || !frame || !Scene) return <p>This step is not needed for the current input.</p>
  const domain = domainFor(run, frame)
  return <div aria-label={`Merge intervals: ${scene.title}`} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    <Scene run={run} frame={frame} domain={domain} />
  </div>
}
