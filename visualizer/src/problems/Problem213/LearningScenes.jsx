// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.

const SCENE_TEXT = {
  'input-output': 'The input is a list of non-negative house values, one entry per house, read in circle order. The output is the largest total you can rob without taking two houses that touch. Two houses touch when they are next to each other, and the last house touches the first.',
  'req-circle': 'Because the houses form a circle, the first and last houses cannot both be robbed. The circle is therefore cut into two straight ranges: one that leaves out the last house, and one that leaves out the first. Each range is solved as a line, and the larger result wins.',
  'impl-start': 'Start with the single-house check. Then open the first straight range with both running values at zero, because nothing before it is counted.',
  'impl-choose': 'For each house, compare two totals. Robbing it adds its value to the total two houses back. Skipping it keeps the best total so far. The larger one becomes the best for this house.',
  'impl-store': 'The chosen best is written into the table for this house. It becomes the newest running value, and the older one moves back to prev2 for the next house.',
  'impl-pass-result': 'When the range is finished, the last running value is the best total for that straight range. The second range is started from the same empty values.',
  'impl-done': 'Both straight ranges are finished. The answer is the larger of the two pass results, which accounts for the circle without robbing both ends.',
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start' || frame.phase === 'init',
  'impl-choose': frame => frame.phase === 'pick',
  'impl-store': frame => frame.phase === 'shift',
  'impl-pass-result': frame => frame.phase === 'pass_done',
  'impl-done': frame => frame.phase === 'done',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${SCENE_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const HOUSE = {
  width: 36, textAlign: 'center', fontFamily: 'monospace', padding: '6px 0', borderRadius: 6,
  border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
}
const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

// Houses in a row, with the first and last marked as neighbours when the circle rule is shown.
function HouseRow({ nums, activeIndex = -1, edgesTouch = false }) {
  return <div aria-label="House values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0', alignItems: 'flex-end' }}>
    {nums.map((value, i) => {
      const edge = edgesTouch && (i === 0 || i === nums.length - 1)
      return <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <span style={{ ...HOUSE, ...(i === activeIndex || edge ? HOT : null) }}>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{i}</small>
      </div>
    })}
  </div>
}

// One straight pass as a table: each house shows the best total stored for it, if any.
function PassTable({ label, nums, table, active, activeIndex }) {
  return <div aria-label={label} style={{ margin: '6px 0' }}>
    <strong>{label}</strong>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 4 }}>
      {nums.map((value, i) => {
        const hot = active && i === activeIndex
        const stored = table[i] !== null && table[i] !== undefined
        return <span key={i} style={{ ...HOUSE, ...(hot ? HOT : null), opacity: stored || active ? 1 : 0.5 }}>
          {stored ? table[i] : `·${value}`}
        </span>
      })}
    </div>
  </div>
}

function Registers({ frame }) {
  const cells = [['prev2', frame.prev2], ['prev1', frame.prev1], ['cur', frame.cur]]
  return <div aria-label="Running values" style={{ display: 'flex', gap: 8, margin: '8px 0', flexWrap: 'wrap' }}>
    {cells.map(([name, value]) => <span key={name} style={{ ...HOUSE, width: 'auto', padding: '4px 10px' }}>
      {name} = {value ?? '—'}
    </span>)}
  </div>
}

function Comparison({ compare }) {
  return <div aria-label="Comparison" style={{ margin: '8px 0' }}>
    <span>{compare.left.label}: {compare.left.value} {compare.op} {compare.right.label}: {compare.right.value}</span>
    <div><em>{compare.verdict}</em></div>
  </div>
}

// Scenes for impl-* use the frame passed by the walkthrough, or the latest matching frame of the run.
export default function LearningScenes({ scene, run, frame }) {
  if (!run) return <p>No valid input to draw.</p>
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  const shown = frame ?? (filter ? run.frames.filter(filter).at(-1) : null) ?? run.frames[0]
  const nums = shown.nums
  const text = <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>

  if (scene.id === 'input-output') return <>
    {text}
    <HouseRow nums={nums} />
  </>

  if (scene.id === 'req-circle') return <>
    {text}
    <HouseRow nums={nums} edgesTouch />
    <p>House {nums.length - 1} and house 0 are neighbours, so one range leaves out the last house and the other leaves out the first.</p>
  </>

  if (scene.id === 'impl-done') return <>
    {text}
    <PassTable label="Pass 1: without last house" nums={nums} table={run.frames.at(-1).dp1} active={false} activeIndex={-1} />
    <PassTable label="Pass 2: without first house" nums={nums} table={run.frames.at(-1).dp2} active={false} activeIndex={-1} />
    <p><strong>Result = {run.result}</strong></p>
  </>

  return <>
    {text}
    <HouseRow nums={nums} activeIndex={shown.index} />
    <PassTable label={`Pass ${shown.pass || 1} table`} nums={nums} table={shown.pass === 2 ? shown.dp2 : shown.dp1} active={shown.pass > 0} activeIndex={shown.index} />
    <Registers frame={shown} />
    {shown.compare && <Comparison compare={shown.compare} />}
    <p>{shown.why}</p>
  </>
}
