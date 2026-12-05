// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses: the input values, the trace frames and the two stored slots.
export { getLearningSteps } from './learningSteps.js'

// Highlight colours for the two stored slots and the current read.
const TONE = { largest: '#bbf7d0', runner: '#fde68a' }
const TD = { border: '1px solid var(--border)', padding: '2px 6px', textAlign: 'center', color: 'var(--text)' }

// Positions of the stored largest and runner-up, labelled with the given words.
function marksFor(snap, labels = { largest: 'largest', runner: 'runner-up' }) {
  const marks = {}
  if (snap?.runnerAt != null) marks[snap.runnerAt] = { tone: 'runner', text: labels.runner }
  if (snap?.largestAt != null) marks[snap.largestAt] = { tone: 'largest', text: labels.largest }
  return marks
}

// Adds a bold border to the position being read now.
function withCurrent(marks, index) {
  if (index == null) return marks
  return { ...marks, [index]: { ...(marks[index] ?? {}), current: true } }
}

// The input values in order, each with its index and any highlight.
function ValueRow({ nums, marks = {}, label = 'Input values' }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {nums.map((v, i) => {
      const mark = marks[i]
      return <div key={i} style={{
        minWidth: 44, padding: '4px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
        border: `${mark?.current ? 2 : 1}px solid ${mark?.current ? 'var(--text)' : 'var(--border)'}`,
        background: mark ? TONE[mark.tone] : 'transparent', color: '#1c1917',
      }}>
        <div>{v}</div>
        <small>{i}{mark?.text ? ` ${mark.text}` : ''}</small>
      </div>
    })}
  </div>
}

// The two stored slots. A slot with no position yet is shown as empty.
function Slots({ largest, runner, largestAt, runnerAt }) {
  const slot = (name, value, at, tone) => <div style={{ padding: '6px 10px', minWidth: 120, boxSizing: 'border-box', border: '1px solid var(--border)', background: TONE[tone], color: '#1c1917', fontFamily: 'monospace' }}>
    <small>{name}</small>
    <div>{value}</div>
    <small>{at == null ? 'no position yet' : `position ${at}`}</small>
  </div>
  return <div aria-label="Stored top two" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    {slot('largest', largest, largestAt, 'largest')}
    {slot('runner-up', runner, runnerAt, 'runner')}
  </div>
}

// The product of the two reduced factors, as the solver forms it.
function Product({ largest, runner }) {
  return <p aria-label="Product" style={{ fontFamily: 'monospace' }}>
    ({largest} - 1) * ({runner} - 1) = <strong>{(largest - 1) * (runner - 1)}</strong>
  </p>
}

// The values as bars, so the size order is visible at a glance.
function Bars({ nums, marks }) {
  const max = Math.max(1, ...nums)
  return <div aria-label="Values as bars" style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 120, overflowX: 'auto' }}>
    {nums.map((v, i) => <div key={i} style={{ flex: '1 0 18px', textAlign: 'center', fontFamily: 'monospace' }}>
      <div style={{ height: Math.max(4, Math.round((v / max) * 96)), background: marks[i] ? TONE[marks[i].tone] : 'var(--surface)', border: '1px solid var(--border)', boxSizing: 'border-box' }} />
      <small>{v}</small>
    </div>)}
  </div>
}

// Every pair of different positions with its product. The best pair is highlighted.
function PairGrid({ nums, best }) {
  return <table aria-label="Product of every pair" style={{ fontFamily: 'monospace', borderCollapse: 'collapse' }}>
    <thead><tr><th /> {nums.map((_, j) => <th key={j} scope="col">{j}</th>)}</tr></thead>
    <tbody>
      {nums.map((a, i) => <tr key={i}>
        <th scope="row">{i}</th>
        {nums.map((b, j) => {
          const hot = best && ((best[0] === i && best[1] === j) || (best[0] === j && best[1] === i))
          return <td key={j} style={{ ...TD, background: hot ? TONE.largest : 'transparent' }}>{i === j ? '-' : (a - 1) * (b - 1)}</td>
        })}
      </tr>)}
    </tbody>
  </table>
}

// The values sorted from largest to smallest, each labelled with its original position.
function SortedChips({ nums }) {
  const order = nums.map((_, i) => i).sort((x, y) => nums[y] - nums[x] || x - y)
  const shown = order.slice(0, 12)
  return <div>
    <div aria-label="Sorted copy" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {shown.map((i, k) => <span key={i} style={{ padding: '4px 8px', fontFamily: 'monospace', border: '1px solid var(--border)', background: k < 2 ? TONE.largest : 'transparent', color: 'var(--text)' }}>
        {nums[i]}<small> from {i}</small>
      </span>)}
    </div>
    {order.length > shown.length ? <small>Showing the largest 12 of {order.length} values.</small> : null}
  </div>
}

// One row per read: the position, its value, and the top two after that read.
function ScanTable({ run }) {
  const updates = run.frames.filter(f => f.phase === 'update')
  const shown = updates.slice(0, 12)
  return <div>
    <table aria-label="Scan of values" style={{ fontFamily: 'monospace', borderCollapse: 'collapse' }}>
      <thead><tr><th style={TD}>position</th><th style={TD}>value</th><th style={TD}>action</th><th style={TD}>largest</th><th style={TD}>runner-up</th></tr></thead>
      <tbody>
        {shown.map(({ snapshot: s }) => <tr key={s.index}>
          <td style={TD}>{s.index}</td><td style={TD}>{s.value}</td><td style={TD}>{s.action}</td><td style={TD}>{s.largest}</td><td style={TD}>{s.runner}</td>
        </tr>)}
      </tbody>
    </table>
    {updates.length > shown.length ? <small>Showing the first {shown.length} of {updates.length} reads.</small> : null}
  </div>
}

// The last snapshot before the walkthrough's done frame holds the final top two.
const finalSnap = run => run.frames.at(-2)?.snapshot ?? {}

// Edge-case beats: the example input with its two chosen positions and the product.
function EdgeVisual({ beat }) {
  const { nums, answer } = beat.example
  const last = beat.trace.frames.at(-2)?.snapshot ?? {}
  return <>
    <ValueRow nums={nums} marks={marksFor(last)} />
    <Slots largest={last.largest} runner={last.runner} largestAt={last.largestAt} runnerAt={last.runnerAt} />
    <Product largest={last.largest} runner={last.runner} />
    <p>Answer for this example: <strong>{answer}</strong>.</p>
  </>
}

// Implementation beats: one picture per frame, with the before and after slot states where they differ.
function StepVisual({ id, step, run }) {
  const s = step.snapshot
  const frames = run.frames
  const at = frames.indexOf(step)
  const previous = at > 0 ? frames[at - 1].snapshot : s
  const nums = run.input.nums

  if (id === 'start-state') return <>
    <ValueRow nums={nums} />
    <Slots largest={s.largest} runner={s.runner} largestAt={null} runnerAt={null} />
  </>

  if (id === 'read-value') return <>
    <ValueRow nums={nums} marks={withCurrent(marksFor(s), s.index)} />
    <Slots largest={s.largest} runner={s.runner} largestAt={s.largestAt} runnerAt={s.runnerAt} />
  </>

  if (id === 'update-top-two') return <>
    <ValueRow nums={nums} marks={withCurrent(marksFor(s), s.index)} />
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <div><small>before</small>
        <Slots largest={previous.largest} runner={previous.runner} largestAt={previous.largestAt} runnerAt={previous.runnerAt} /></div>
      <div><small>after</small>
        <Slots largest={s.largest} runner={s.runner} largestAt={s.largestAt} runnerAt={s.runnerAt} /></div>
    </div>
  </>

  if (id === 'form-product') return <>
    <ValueRow nums={nums} marks={marksFor(s)} />
    <Product largest={s.largest} runner={s.runner} />
  </>

  if (id === 'return-answer') return <>
    <ValueRow nums={nums} marks={marksFor(finalSnap(run))} />
    <p>Returned value: <output aria-label="Returned answer" style={{ fontFamily: 'monospace', fontSize: '1.3em' }}>{run.result}</output></p>
  </>

  return null
}

// Concept scenes: each picture shows the idea using the current run's values and frames.
function ConceptVisual({ id, run }) {
  const nums = run?.input?.nums ?? []
  if (!nums.length) return null
  const final = finalSnap(run)
  const topMarks = marksFor(final)
  const slots = <Slots largest={final.largest} runner={final.runner} largestAt={final.largestAt} runnerAt={final.runnerAt} />

  if (id === 'input-output') return <>
    <ValueRow nums={nums} />
    <p>Answer for this input: <output aria-label="Answer" style={{ fontFamily: 'monospace' }}>{run.result}</output></p>
  </>

  if (id === 'two-positions') return <>
    <ValueRow nums={nums} marks={marksFor(final, { largest: 'first pick', runner: 'second pick' })} />
    <small>The two picks are different positions. If their values match, both still count.</small>
  </>

  if (id === 'why-top-two') return <>
    <Bars nums={nums} marks={topMarks} />
    <Product largest={final.largest} runner={final.runner} />
  </>

  if (id === 'no-sort-needed') return <>
    <ValueRow nums={nums} marks={topMarks} />
    {slots}
  </>

  if (id === 'runner-slot') {
    const tie = final.largest === final.runner
    return <>
      <ValueRow nums={nums} marks={topMarks} />
      {slots}
      <small>{tie
        ? `Equal values ${final.largest} sit at positions ${final.largestAt} and ${final.runnerAt}, so the second slot is needed.`
        : 'These two values differ, so the second slot holds the runner-up.'}</small>
    </>
  }

  if (id === 'brute-force-pairs') {
    const n = nums.length
    if (n <= 10) return <>
      <PairGrid nums={nums} best={[final.largestAt, final.runnerAt]} />
      <small>Each cell is the product for one pair of positions. The best cell is highlighted.</small>
    </>
    return <>
      <ValueRow nums={nums} marks={topMarks} />
      <small>{n} values give {(n * (n - 1)) / 2} pairs. The full grid is omitted for long inputs.</small>
    </>
  }

  if (id === 'sort-then-take-two') return <>
    <ValueRow nums={nums} />
    <SortedChips nums={nums} />
  </>

  if (id === 'one-pass-top-two') return <>
    <ValueRow nums={nums} marks={topMarks} />
    <ScanTable run={run} />
  </>

  if (id === 'chosen-approach') return <>
    <ValueRow nums={nums} marks={topMarks} />
    {slots}
    <Product largest={final.largest} runner={final.runner} />
  </>

  return null
}

export default function LearningScenes({ scene, beat, run }) {
  const text = <div className="guided-learning__caption"><p>{beat?.narration}</p></div>;
  if (beat?.example) return <div style={{ display: 'grid', gap: 10 }}>
    <EdgeVisual beat={beat} />
    {text}
  </div>;
  if (beat?.step) return <div style={{ display: 'grid', gap: 10 }}>
    <StepVisual id={scene.id} step={beat.step} run={run} />
    {text}
  </div>;
  return <div style={{ display: 'grid', gap: 10 }}>
    <small aria-label="Stage concept">{scene.title}</small>
    <ConceptVisual id={scene.id} run={run} />
    {text}
  </div>;
}
