// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// The stack is drawn top first, so the item that next() or hasNext() looks at is the top row.

// Narration for the scenes that have no per-frame picture. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-shape': 'The input is a list whose items are integers or lists, and those lists can contain lists again. The depth is not fixed. The iterator must still return the integers in left-to-right order, without building a flat copy first.',
  'intuition-reverse': 'The stack is filled in reverse, so the first item of the input is on top. Each later item sits below it, and the top is always the next item to read.',
  'chosen-strategy': 'The stack holds the items still waiting to be read. hasNext() opens lists on top until an integer is exposed, and next() pops that integer. Each list is opened once and each integer is popped once, so the total work is proportional to the number of elements.',
}

// Implementation scenes show the trace frames that match one part of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-peek': frame => frame.phase === 'loop' && frame.hasNextResult === null,
  'impl-found': frame => frame.phase === 'loop' && frame.hasNextResult === true,
  'impl-expand': frame => frame.phase === 'expand',
  'impl-done': frame => frame.phase === 'done',
  'impl-next': frame => frame.phase === 'update',
}

const CELL = {
  display: 'flex', gap: 8, alignItems: 'center', padding: '4px 8px', borderRadius: 6,
  border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontSize: 13,
}
const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

// The stack drawn top first. The top row is the one hasNext() and next() look at.
// hot is the item to highlight: the current top, or a list that is being popped.
function StackColumn({ label, items, hot }) {
  const topFirst = [...items].reverse()
  return <figure aria-label={label} style={{ margin: '8px 0', flex: '1 1 180px' }}>
    <figcaption><strong>{label}</strong></figcaption>
    {topFirst.length === 0
      ? <small>stack is empty</small>
      : <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        {topFirst.map((item, index) => <li key={item.id} style={{
          ...CELL,
          ...(item.id === hot ? HOT : {}),
          borderStyle: item.isInteger ? 'solid' : 'dashed',
        }}>
          <span style={{ width: 34, fontSize: 11, fontWeight: 700 }}>{index === 0 ? 'top' : ''}</span>
          <code>{item.display}</code>
          <small style={{ marginLeft: 'auto' }}>{item.isInteger ? 'integer' : 'list'}</small>
        </li>)}
      </ol>}
  </figure>
}

// Every value emitted so far. The newest one is highlighted.
function OutputStrip({ values, newest }) {
  return <div aria-label="Output so far" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>
    <span>Output:</span>
    {values.length === 0 ? <small>nothing emitted yet</small> : values.map((value, index) => <code key={index} style={{
      padding: '3px 6px', borderRadius: 4, border: '1px solid var(--border)',
      background: index === newest ? 'var(--primary)' : 'var(--surface)',
      color: index === newest ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>{value}</code>)}
  </div>
}

// One frame of the run. Expansion is shown as before and after, because the popped list is gone afterwards.
function FrameCard({ frame, previous }) {
  if (frame.phase === 'expand' && previous) {
    return <>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <StackColumn label="Before: the list is on top" items={previous.stack} hot={previous.topId} />
        <StackColumn label="After: its items are pushed in reverse" items={frame.stack} hot={frame.topId} />
      </div>
      <p>{frame.why}</p>
    </>
  }
  return <>
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <StackColumn label={frame.phase === 'update' ? 'Stack after the pop' : 'Stack'} items={frame.stack} hot={frame.phase === 'update' ? null : frame.topId} />
    </div>
    <OutputStrip values={frame.output} newest={frame.phase === 'update' ? frame.output.length - 1 : -1} />
    {frame.hasNextResult !== null && <p>hasNext() = <output>{String(frame.hasNextResult)}</output></p>}
    <p>{frame.why}</p>
  </>
}

// The input as an indented list, so the nesting depth is visible.
function InputShape({ run }) {
  const rows = []
  const walk = (value, depth) => value.forEach(item => {
    rows.push({ depth, text: Array.isArray(item) ? `list of ${item.length} item(s)` : String(item), isList: Array.isArray(item) })
    if (Array.isArray(item)) walk(item, depth + 1)
  })
  walk(run.input, 0)
  return <ol aria-label="Input structure" style={{ listStyle: 'none', margin: '8px 0', padding: 0 }}>
    {rows.map((row, index) => <li key={index} style={{ paddingLeft: row.depth * 18, fontFamily: 'monospace', margin: '2px 0' }}>
      <span style={{ fontWeight: row.isList ? 400 : 700 }}>{row.text}</span>
      <small style={{ marginLeft: 8 }}>{row.isList ? 'list, opened later' : 'integer, returned by next()'}</small>
    </li>)}
  </ol>
}

// The stack right after the first push, drawn so the reverse order is visible.
function ReversedStart({ run }) {
  const first = run.frames[0]
  return <>
    <StackColumn label="Stack after the reverse push" items={first.stack} hot={first.topId} />
    <p>The first item of the input is the top row.</p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id === 'input-shape') return <InputShape run={run} />
  if (id === 'intuition-reverse') return <ReversedStart run={run} />
  if (id === 'chosen-strategy') return null

  const filter = IMPLEMENTATION_FILTERS[id]
  if (!filter) return null
  const matches = run.frames
    .map((frame, index) => ({ frame, index }))
    .filter(({ frame }) => filter(frame))
  if (!matches.length) return <p>This step does not run for the current input.</p>
  return <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
    {matches.map(({ frame, index }) => <li key={index} style={{ margin: '0 0 12px' }}>
      <FrameCard frame={frame} previous={run.frames[index - 1]} />
    </li>)}
  </ol>
}

// Each step of the walkthrough is one frame of the trace, or a narration-only beat from SCENE_TEXT.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames
      .filter(filter)
      .map(frame => ({ title: scene.title, narration: frame.why, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
