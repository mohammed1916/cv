// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses, or from a fixed edge case.
import { getLearningSteps, edgeRun, EDGE_BY_ID } from './learningSteps.js'
import { greedyGroups } from './algorithm.js'

export { getLearningSteps }

const LIMIT = 40

// Inline styles for each flower state. Solid flowers are ready, dashed ones are still waiting, dark ones form a bouquet.
const TONES = {
  idle: { background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border)', fontWeight: 400 },
  ready: { background: 'var(--surface)', color: 'var(--text)', border: '2px solid var(--primary)', fontWeight: 700 },
  waiting: { background: 'var(--surface)', color: 'var(--text)', border: '1px dashed var(--border)', fontWeight: 400, opacity: 0.5 },
  bouquet: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', border: '1px solid var(--primary)', fontWeight: 700 },
  answer: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', border: '3px double var(--text)', fontWeight: 700 },
}

// A single bloom day, drawn in the tone that says whether it is ready, waiting or inside a bouquet.
function Pill({ day, tone = 'idle' }) {
  return <span className="guided-learning__piece" data-tone={tone} style={{ fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, ...TONES[tone] }}>{day}</span>
}

// The garden in order. With a day, flowers bloomed by it are solid and the rest are faded; greedy groups are drawn dark.
function Garden({ days, day = null, groups = [], label }) {
  const inGroup = i => groups.some(([first, last]) => i >= first && i <= last)
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {days.map((value, i) => {
      let tone = 'idle'
      if (day !== null) tone = inGroup(i) ? 'bouquet' : value <= day ? 'ready' : 'waiting'
      return <span key={i} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 34 }}>
        <Pill day={value} tone={tone} />
        <small style={{ opacity: 0.6 }}>{i}</small>
      </span>
    })}
  </div>
}

// A search range over the day axis: shaded from lo to hi, with the probed day as a marker.
function RangeBar({ min, max, lo, hi, mid = null, verdict = null }) {
  const span = max - min || 1
  const at = value => `${((value - min) / span) * 100}%`
  const verdictText = verdict === null ? '' : verdict ? ', works' : ', too early'
  return <figure aria-label={`Search range from ${lo} to ${hi}`} style={{ margin: '8px 0' }}>
    <div style={{ position: 'relative', height: 22, borderRadius: 6, background: 'var(--surface)', border: '1px solid var(--border)' }}>
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: at(lo), width: `${((hi - lo) / span) * 100}%`, background: 'var(--primary)', opacity: 0.35, borderRadius: 6 }} />
      {mid !== null && <div style={{ position: 'absolute', top: -4, bottom: -4, left: at(mid), width: 3, background: 'var(--text)', borderRadius: 2 }} />}
    </div>
    <figcaption><small>Days {min} to {max}. Range [{lo}, {hi}]{mid !== null ? `, probe ${mid}` : ''}{verdictText}.</small></figcaption>
  </figure>
}

// A labelled bar for comparing counts.
function Bar({ label, value, max }) {
  return <div style={{ display: 'grid', gridTemplateColumns: '14em 1fr 4em', gap: 8, alignItems: 'center' }}>
    <span>{label}</span>
    <div style={{ height: 12, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, overflow: 'hidden' }}>
      <div style={{ width: `${max > 0 ? (value / max) * 100 : 0}%`, height: '100%', background: 'var(--primary)' }} />
    </div>
    <output>{value}</output>
  </div>
}

const answerDay = run => (run.result > 0 ? run.result : Math.max(...run.input.bloomDay))
const testFrames = run => run.frames.filter(f => f.phase === 'feasible' || f.phase === 'infeasible')
const distinctSorted = days => [...new Set(days)].sort((a, b) => a - b)
const bouquetsAt = (run, day) => greedyGroups(run.input.bloomDay, run.input.k, day).length

// One fixed edge case: its garden at the answer day, with the bouquets the greedy scan closes there.
function EdgeView({ edge }) {
  const run = edgeRun(edge)
  const { bloomDay, k } = run.input
  const day = run.result > 0 ? run.result : null
  const groups = day === null ? [] : greedyGroups(bloomDay, k, day)
  return <div style={{ display: 'grid', gap: 8 }}>
    <p>{bloomDay.length} flowers, m = {edge.input.m}, k = {edge.input.k}</p>
    <Garden days={bloomDay} day={day} groups={groups} label="Bloom days of the edge case" />
    <p>{day === null ? 'No day works, so no flower is shaded.' : `On day ${day} the dark flowers form ${groups.length} bouquets of ${k}.`}</p>
    <output aria-label="Solver answer">Answer: {run.result}</output>
  </div>
}

function ProblemInput({ run }) {
  const { bloomDay, m, k } = run.input
  return <div style={{ display: 'grid', gap: 6 }}>
    <p>Bouquets wanted: m = {m}. Flowers per bouquet: k = {k}. Flowers in the garden: {bloomDay.length}.</p>
    <Garden days={bloomDay} label="Bloom day of each flower" />
  </div>
}

function ProblemAnswer({ run }) {
  const { bloomDay, k, m } = run.input
  const day = run.result > 0 ? run.result : null
  return <div style={{ display: 'grid', gap: 6 }}>
    <Garden days={bloomDay} day={day} groups={day === null ? [] : greedyGroups(bloomDay, k, day)} label="Flowers ready on the answer day" />
    <p>{day === null ? 'No day in this garden works, so no flower is ready for a bouquet.' : `On day ${day}, solid flowers are ready and faded ones are not. The dark flowers are the bouquets the scan closes, and the test needs ${m}.`}</p>
  </div>
}

function WhyMonotone({ run }) {
  const list = testFrames(run).map(f => ({ day: f.snapshot.mid, ok: f.snapshot.ok })).sort((a, b) => a.day - b.day)
  if (!list.length) return <p>No day test is needed for this input.</p>
  const monotone = list.every((item, i) => i === 0 || !list[i - 1].ok || item.ok)
  return <div style={{ display: 'grid', gap: 6 }}>
    <div aria-label="Tested days in value order" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {list.map((item, i) => <Pill key={i} day={`${item.day}: ${item.ok ? 'works' : 'fails'}`} tone={item.ok ? 'ready' : 'waiting'} />)}
    </div>
    <p>{monotone ? 'In value order, no success is followed by a failure, so there is one boundary to find.' : 'In value order this run shows a failure after a success, which the monotone argument rules out.'}</p>
  </div>
}

function WhyGreedyRuns({ run }) {
  const { bloomDay, k, m } = run.input
  const day = answerDay(run)
  const groups = greedyGroups(bloomDay, k, day)
  return <div style={{ display: 'grid', gap: 6 }}>
    <p>Scanning left to right at day {day}, the run counter closes {groups.length} bouquet{groups.length === 1 ? '' : 's'} of {k}. The test needs {m}.</p>
    <Garden days={bloomDay} day={day} groups={groups} label="Greedy groups at one day" />
  </div>
}

function WhySearchRange({ run }) {
  const days = run.input.bloomDay
  const min = Math.min(...days), max = Math.max(...days)
  const rows = run.frames.filter(f => f.phase === 'probe')
  if (!rows.length) return <p>No range is searched, because the size check already returned -1.</p>
  return <div style={{ display: 'grid', gap: 4 }}>
    {rows.map((f, i) => <RangeBar key={i} min={min} max={max} lo={f.snapshot.lo} hi={f.snapshot.hi} mid={f.snapshot.mid} />)}
    <p>Each row shows the range before one test. The first row is the full range from {min} to {max}.</p>
  </div>
}

function AltEveryDay({ run }) {
  const { bloomDay, m } = run.input
  if (run.result <= 0) return <p>The size check returns -1, so no day is tested.</p>
  const top = run.result
  const shown = Array.from({ length: Math.min(top, LIMIT) }, (_, i) => i + 1)
  return <div style={{ display: 'grid', gap: 6 }}>
    <div aria-label="Days tested from one upward" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {shown.map(day => {
        const tone = day === run.result ? 'answer' : bouquetsAt(run, day) >= m ? 'ready' : 'waiting'
        return <Pill key={day} day={day} tone={tone} />
      })}
    </div>
    <p>{top > shown.length ? `The first ${shown.length} of ${top} days are shown. Each test scans all ${bloomDay.length} flowers.` : `Days 1 to ${top} are tested in turn, and the first working day is the answer.`}</p>
  </div>
}

function AltSortedDays({ run }) {
  const { bloomDay, m } = run.input
  const distinct = distinctSorted(bloomDay)
  const endAt = run.result > 0 ? distinct.indexOf(run.result) : distinct.length - 1
  const shown = distinct.slice(0, endAt + 1)
  return <div style={{ display: 'grid', gap: 6 }}>
    <div aria-label="Distinct bloom days in order" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {shown.map(day => {
        const tone = day === run.result ? 'answer' : bouquetsAt(run, day) >= m ? 'ready' : 'waiting'
        return <Pill key={day} day={day} tone={tone} />
      })}
    </div>
    <p>{run.result > 0 ? `Tests stop at the first working distinct day, ${run.result}. ${shown.length} of ${distinct.length} distinct days are tested.` : `The size check returns -1 first, so the ${distinct.length} distinct days are not tested.`}</p>
  </div>
}

function AltWindowCheck({ run }) {
  const { bloomDay, k } = run.input
  const day = answerDay(run)
  const starts = Array.from({ length: Math.max(0, bloomDay.length - k + 1) }, (_, s) => s)
  if (!starts.length) return <p>No window of {k} flowers fits in the garden.</p>
  const shown = starts.slice(0, 12)
  return <div style={{ display: 'grid', gap: 6 }}>
    <p>Checking day {day}: each window of {k} adjacent flowers passes only if every flower in it has bloomed.</p>
    {shown.map(s => {
      const windowDays = bloomDay.slice(s, s + k)
      const all = windowDays.every(b => b <= day)
      return <div key={s} aria-label={`Window starting at flower ${s}`} style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
        <small style={{ minWidth: '9em' }}>flowers {s} to {s + k - 1}</small>
        {windowDays.map((value, j) => <Pill key={j} day={value} tone={value <= day ? 'ready' : 'waiting'} />)}
        <output>{all ? 'all bloomed' : 'not all bloomed'}</output>
      </div>
    })}
    {starts.length > shown.length && <small>{starts.length - shown.length} more windows follow the same check.</small>}
  </div>
}

function SelectionChoice({ run }) {
  const days = run.input.bloomDay
  const distinct = distinctSorted(days)
  const every = run.result > 0 ? run.result : 0
  const sorted = run.result > 0 ? distinct.indexOf(run.result) + 1 : 0
  const binary = testFrames(run).length
  const max = Math.max(every, sorted, binary, 1)
  return <div style={{ display: 'grid', gap: 6 }}>
    <Bar label="Tests: every day" value={every} max={max} />
    <Bar label="Tests: distinct days" value={sorted} max={max} />
    <Bar label="Tests: binary search" value={binary} max={max} />
    <p>Binary search runs {binary} tests here, and each test scans the {days.length} flowers once.</p>
  </div>
}

function ImplRead({ run }) {
  const { bloomDay, m, k } = run.input
  return <div style={{ display: 'grid', gap: 6 }}>
    <p>The goal is the earliest day with m = {m} bouquets of k = {k} adjacent ready flowers.</p>
    <Garden days={bloomDay} label="Garden to read" />
  </div>
}

function ImplEnough({ run }) {
  const { bloomDay, m, k } = run.input
  const need = m * k, have = bloomDay.length
  const max = Math.max(need, have)
  return <div style={{ display: 'grid', gap: 6 }}>
    <Bar label="Flowers needed, m times k" value={need} max={max} />
    <Bar label="Flowers in the garden" value={have} max={max} />
    <p>{need > have ? `${need} is more than ${have}, so the solver returns -1 at once.` : `${need} fits within ${have}, so the search begins.`}</p>
  </div>
}

function ImplRange({ run, step }) {
  const days = run.input.bloomDay
  const min = Math.min(...days), max = Math.max(...days)
  const s = step ? step.snapshot : { lo: min, hi: max }
  return <div style={{ display: 'grid', gap: 6 }}>
    <RangeBar min={min} max={max} lo={s.lo ?? min} hi={s.hi ?? max} />
    <Garden days={days} label="Bloom days" />
  </div>
}

// One probe of the binary search: the range, the tested day, the flowers ready by it and the greedy bouquets.
function ProbeView({ run, step }) {
  const s = step?.snapshot
  if (!s || s.mid === null || s.mid === undefined) return <p>This step is not needed for this input.</p>
  const { bloomDay, k, m } = run.input
  const groups = greedyGroups(bloomDay, k, s.mid)
  const verdict = s.ok ?? null
  const outcome = verdict === null ? `Testing day ${s.mid}.` : verdict ? `Day ${s.mid} works, so hi moves down to it.` : `Day ${s.mid} fails, so lo moves past it.`
  return <div style={{ display: 'grid', gap: 6 }}>
    <RangeBar min={Math.min(...bloomDay)} max={Math.max(...bloomDay)} lo={s.lo} hi={s.hi} mid={s.mid} verdict={verdict} />
    <Garden days={bloomDay} day={s.mid} groups={groups} label={`Flowers ready by day ${s.mid}`} />
    <p>{outcome} The greedy scan closes {groups.length} bouquets, and {m} are needed.</p>
  </div>
}

function ImplDone({ run }) {
  if (run.result <= 0) return <p>The solver returns {run.result}, so no range is left to search.</p>
  const { bloomDay } = run.input
  const day = run.result
  return <div style={{ display: 'grid', gap: 6 }}>
    <RangeBar min={Math.min(...bloomDay)} max={Math.max(...bloomDay)} lo={day} hi={day} mid={day} />
    <Garden days={bloomDay} day={day} groups={greedyGroups(bloomDay, run.input.k, day)} label="Earliest working day" />
    <output aria-label="Solver answer">Answer: {day}</output>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = EDGE_BY_ID.get(scene.id)
  if (edge) return <EdgeView edge={edge} />
  if (!run) return null
  const step = beat?.step
  switch (scene.id) {
    case 'problem-input': return <ProblemInput run={run} />
    case 'problem-answer': return <ProblemAnswer run={run} />
    case 'why-monotone': return <WhyMonotone run={run} />
    case 'why-greedy-runs': return <WhyGreedyRuns run={run} />
    case 'why-search-range': return <WhySearchRange run={run} />
    case 'alt-every-day': return <AltEveryDay run={run} />
    case 'alt-sorted-days': return <AltSortedDays run={run} />
    case 'alt-window-check': return <AltWindowCheck run={run} />
    case 'selection-choice': return <SelectionChoice run={run} />
    case 'impl-read': return <ImplRead run={run} />
    case 'impl-enough': return <ImplEnough run={run} />
    case 'impl-range': return <ImplRange run={run} step={step} />
    case 'impl-test':
    case 'impl-feasible':
    case 'impl-infeasible': return <ProbeView run={run} step={step} />
    case 'impl-done': return <ImplDone run={run} />
    default: return null
  }
}
