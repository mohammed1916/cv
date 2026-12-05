import { buildTrace } from './algorithm'
import { EDGE_CASES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

// Every picture is drawn from run data: a bar per word, as tall as its letter count.
const BAR_MAX = 96
const wordsOf = text => text.split(' ')
const scaleOf = text => Math.max(1, ...wordsOf(text).map(w => w.length))
const barHeight = (length, scale) => Math.max(8, Math.round(length / scale * BAR_MAX))

// Equal neighbours in a list are the ties whose order must stay put.
const adjacentTies = words => {
  const marks = {}
  words.forEach((w, i) => {
    if (i > 0 && words[i - 1].length === w.length) { marks[i] = 'tie'; marks[i - 1] = 'tie' }
  })
  return marks
}

const findTie = words => {
  for (let i = 0; i < words.length; i++) {
    for (let j = i + 1; j < words.length; j++) {
      if (words[i].length === words[j].length) return [i, j]
    }
  }
  return null
}

const MARK_STYLE = {
  hole: { background: 'transparent', borderStyle: 'dashed' },
  compare: { background: 'var(--primary)', color: 'var(--on-primary, #fff)' },
  placed: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  moved: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', opacity: 0.6 },
  sorted: { borderColor: 'var(--primary)' },
  rest: { opacity: 0.45 },
  tie: { outline: '2px solid var(--text)' },
}

// One column per word. A null word is the open place, drawn dashed at the picked word's length.
function LengthBars({ label, words, marks = {}, scale, holeLength = 0 }) {
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <figcaption><strong>{label}</strong></figcaption>
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 6, marginTop: 6 }}>
      {words.map((word, i) => {
        const open = word === null
        const length = open ? holeLength : word.length
        return <div key={i} title={open ? 'open place' : word} style={{ width: 46, display: 'grid', justifyItems: 'center', gap: 3 }}>
          <span style={{ fontFamily: 'monospace', fontSize: 12, maxWidth: 46, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{open ? '·' : word}</span>
          <span style={{
            width: 30, height: barHeight(length, scale), borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--border)',
            borderRadius: 4, background: 'var(--surface)', ...MARK_STYLE[marks[i]],
          }} />
          <small style={{ color: 'var(--text-dim)' }}>{open ? '' : length}</small>
        </div>
      })}
    </div>
  </figure>
}

function EdgeScene({ edge }) {
  const trace = buildTrace(edge.input)
  const words = wordsOf(edge.input)
  const scale = scaleOf(edge.input)
  const shifts = trace.frames.filter(f => f.phase === 'shift').length
  return <>
    <LengthBars label="Input words" words={words} scale={scale} />
    <LengthBars label="Output words" words={wordsOf(trace.result)} scale={scale} marks={adjacentTies(wordsOf(trace.result))} />
    <p>{`The insertion steps make ${shifts} shift${shifts === 1 ? '' : 's'} in total.`}</p>
  </>
}

// The state during one implementation frame. While placing, the picked word fills the open place.
function StateRow({ beat, run }) {
  const step = beat.step
  const snap = step?.snapshot
  if (!snap) return null
  const { hole, picked, compare } = snap
  const placing = step.phase === 'insert' && hole !== null
  const words = snap.order.map((w, i) => (placing && i === hole ? picked : w))
  const marks = {}
  if (compare !== null && compare !== undefined && compare >= 0) marks[compare] = 'compare'
  if (step.phase === 'shift' && hole !== null) marks[hole + 1] = 'moved'
  if (hole !== null) marks[hole] = placing ? 'placed' : 'hole'
  return <>
    <LengthBars label="Current order (bar height is letter count)" words={words} marks={marks} scale={scaleOf(run.input)} holeLength={picked?.length ?? 0} />
    <p>Picked word: {picked ?? 'none'}{hole !== null ? ` · open place ${hole}` : ''}</p>
  </>
}

// Before the last pick, everything left of the open place is already sorted by length.
function SortedPrefix({ run, scale }) {
  const picks = run.frames.filter(f => f.phase === 'pick')
  const frame = picks[picks.length - 1]
  if (!frame) return <LengthBars label="One word, so nothing is picked" words={wordsOf(run.input)} scale={scale} />
  const { order, hole, picked } = frame.snapshot
  const marks = {}
  order.forEach((_, i) => { marks[i] = i < hole ? 'sorted' : i === hole ? 'hole' : 'rest' })
  return <>
    <LengthBars label="Before the last pick: the left part is sorted" words={order} marks={marks} scale={scale} holeLength={picked.length} />
    <p>{`Only "${picked}" needs a place. The sorted left part is not reordered.`}</p>
  </>
}

function TieScene({ words, scale }) {
  const found = findTie(words)
  if (!found) return <LengthBars label="No two words in this input have the same length" words={words} scale={scale} />
  const [i, j] = found
  return <>
    <LengthBars label="Words that tie in length" words={words} marks={{ [i]: 'tie', [j]: 'tie' }} scale={scale} />
    <p>{`"${words[i]}" and "${words[j]}" both have ${words[i].length} letters, so the earlier one keeps the first place.`}</p>
  </>
}

// Work for this input. Selection and insertion are counted from the run; the others are estimates.
const COST_KEY = { 'alt-selection': 'selection', 'alt-library-sort': 'library', 'alt-length-buckets': 'buckets', 'choice-insertion': 'insertion' }

function CostBars({ wordCount, checks, active }) {
  const w = wordCount
  const rows = [
    { key: 'selection', label: 'Repeated minimum', value: w * (w - 1) / 2, note: 'exact for this count' },
    { key: 'library', label: 'Library stable sort', value: w > 1 ? Math.round(w * Math.log2(w)) : 0, note: 'estimate, w log w' },
    { key: 'buckets', label: 'Length buckets', value: w + 50, note: 'estimate, w + 50' },
    { key: 'insertion', label: 'Insertion sort', value: checks, note: 'length checks in this run' },
  ]
  const top = Math.max(1, ...rows.map(r => r.value))
  return <div aria-label="Work for this input" style={{ display: 'grid', gap: 6, margin: '8px 0' }}>
    {rows.map(row => <div key={row.key} style={{ display: 'grid', gridTemplateColumns: '150px 1fr 56px 170px', gap: 8, alignItems: 'center', fontWeight: row.key === active ? 700 : 400 }}>
      <span>{row.label}</span>
      <span style={{ height: 12, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 4 }}>
        <span style={{ display: 'block', height: '100%', width: `${row.value / top * 100}%`, background: row.key === active ? 'var(--primary)' : 'var(--text-dim)', borderRadius: 4 }} />
      </span>
      <small>{row.value}</small>
      <small style={{ color: 'var(--text-dim)' }}>{row.note}</small>
    </div>)}
  </div>
}

const APPROACH_ROWS = {
  'alt-selection': ['Brute force, repeated minimum', 'About w² / 2 comparisons, always', 'Simple to state, but it never stops early'],
  'alt-library-sort': ['Library stable sort', 'About w log w comparisons', 'Fastest here, but no steps to show'],
  'alt-length-buckets': ['Length buckets', 'About w + 50 operations', 'Fast and stable, but needs one bucket per length'],
  'choice-insertion': ['Insertion sort', 'About w² in the worst case, fewer when partly ordered', 'Stable, simple, and every move can be shown'],
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const edge = EDGE_CASES.find(e => e.id === id)
  if (edge) return <EdgeScene edge={edge} />

  const words = wordsOf(run.input)
  const scale = scaleOf(run.input)
  const resultWords = wordsOf(run.result)

  if (id === 'input-output') return <>
    <LengthBars label="Example input" words={words} scale={scale} />
    <LengthBars label="Example output" words={resultWords} scale={scale} />
  </>

  if (id === 'expected-output') return <LengthBars label="Answer, with equal lengths outlined" words={resultWords} scale={scale} marks={adjacentTies(resultWords)} />

  if (id === 'why-length-only') return <>
    <LengthBars label="Each word, with its length" words={words} scale={scale} />
    <p>{`Only these lengths are compared: ${words.map(w => w.length).join(', ')}.`}</p>
  </>

  if (id === 'why-sorted-prefix') return <SortedPrefix run={run} scale={scale} />

  if (id === 'why-stable-ties') return <TieScene words={words} scale={scale} />

  if (APPROACH_ROWS[id]) {
    const rows = APPROACH_ROWS[id]
    return <>
      <table className="guided-table"><thead><tr><th>Approach</th><th>Cost</th><th>Trade-off</th></tr></thead>
        <tbody><tr>{rows.map((cell, i) => <td key={i}>{cell}</td>)}</tr></tbody></table>
      <CostBars wordCount={words.length} checks={run.frames.filter(f => f.phase === 'compare').length} active={COST_KEY[id]} />
    </>
  }

  if (beat?.step) return <StateRow beat={beat} run={run} />
  return null
}
