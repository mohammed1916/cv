import { EDGE_EXAMPLES, PHASE_SCENES, facts } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

// Each letter of the union as a bar pair: its count in word1 and in word2. Bars show the redistribution directly.
// `mode` picks which marks to draw: 'tally' shows both counts, 'letters' marks letters missing from one word,
// 'frequencies' also shows the sorted count lists that are compared.
function CountBars({ table, mode = 'tally' }) {
  const max = Math.max(1, ...table.flatMap(row => [row.in1, row.in2]))
  const bar = (count, missing) => <span style={{
    display: 'inline-block', height: 10, width: count ? count * 18 : 0, verticalAlign: 'middle',
    background: missing ? 'transparent' : 'var(--primary)', border: missing ? '1px dashed var(--border)' : 'none',
  }} />
  return <figure aria-label="Letter counts for both words" style={{ margin: '8px 0' }}>
    <table className="guided-table">
      <thead><tr><th>Letter</th><th>word1</th><th>word2</th></tr></thead>
      <tbody>{table.map(row => {
        const miss1 = mode === 'letters' && row.in1 === 0
        const miss2 = mode === 'letters' && row.in2 === 0
        return <tr key={row.letter}>
          <td style={{ fontFamily: 'monospace', fontWeight: 700 }}>{row.letter}</td>
          <td>{row.in1 || (miss1 ? 'missing' : 0)} {bar(row.in1, miss1)}</td>
          <td>{row.in2 || (miss2 ? 'missing' : 0)} {bar(row.in2, miss2)}</td>
        </tr>
      })}</tbody>
    </table>
    <figcaption>Bar scale: {max} letter{max === 1 ? '' : 's'} = full width. Positions are ignored, only counts are kept.</figcaption>
  </figure>
}

// Sorted count lists, the exact values the frequency line compares with join(',').
function SortedCounts({ freq1, freq2, same }) {
  return <p aria-label="Sorted counts">
    word1 sorted: [{freq1.join(', ')}] &middot; word2 sorted: [{freq2.join(', ')}] &middot; {same ? 'equal' : 'different'}
  </p>
}

// Shows the letter sets as chips, so a missing letter is visible at a glance.
function LetterSets({ word1, word2 }) {
  const { letters1, letters2, sameLetters } = facts(word1, word2)
  const union = [...new Set([...letters1, ...letters2])].sort()
  const chip = (letter, has) => <span key={letter} style={{
    display: 'inline-block', width: 24, textAlign: 'center', margin: 2, borderRadius: 6, fontFamily: 'monospace',
    border: '1px solid var(--border)', background: has ? 'var(--primary)' : 'transparent',
    color: has ? 'var(--on-primary, #fff)' : 'var(--text)', textDecoration: has ? 'none' : 'line-through',
  }}>{letter}</span>
  return <div aria-label="Distinct letters of each word">
    <div>word1: {union.map(l => chip(l, letters1.includes(l)))}</div>
    <div>word2: {union.map(l => chip(l, letters2.includes(l)))}</div>
    <p>{sameLetters ? 'The letter sets match.' : 'The letter sets differ, so the check stops here.'}</p>
  </div>
}

function Tallies({ word1, word2, mode }) {
  const { table } = facts(word1, word2)
  return <CountBars table={table} mode={mode} />
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id in EDGE_EXAMPLES) {
    const edge = EDGE_EXAMPLES[id]
    const f = facts(edge.word1, edge.word2)
    return <>
      <p>Edge input: word1 = "{edge.word1}", word2 = "{edge.word2}".</p>
      <LetterSets word1={edge.word1} word2={edge.word2} />
      <Tallies word1={edge.word1} word2={edge.word2} mode="letters" />
      {f.sameLetters && <SortedCounts freq1={f.freq1} freq2={f.freq2} same={f.sameFreq} />}
      <p role="status">Result: {edge.result ? 'close' : 'not close'}</p>
    </>
  }
  if (!run) return null
  const { word1, word2 } = run.input
  if (id in PHASE_SCENES) {
    const phase = PHASE_SCENES[id]
    const frame = run.frames.filter(f => f.phase === phase).at(-1)
    const snap = frame?.snapshot || {}
    if (phase === 'start') return <>
      <p role="status">{frame.message}</p>
      <p>word1 = "{word1}", word2 = "{word2}"</p>
    </>
    if (phase === 'tally') return <>
      <p role="status">{frame.message}</p>
      <Tallies word1={word1} word2={word2} />
    </>
    if (phase === 'letters') return <>
      <p role="status">{frame.message}</p>
      <LetterSets word1={word1} word2={word2} />
      <Tallies word1={word1} word2={word2} mode="letters" />
    </>
    if (phase === 'frequencies') return <>
      <p role="status">{frame.message}</p>
      <SortedCounts freq1={snap.freq1} freq2={snap.freq2} same={snap.sameFreq} />
    </>
    return <>
      {frame ? <p role="status">{frame.message}</p> : <p>This step does not run for this pair.</p>}
      {snap.freq1 && <SortedCounts freq1={snap.freq1} freq2={snap.freq2} same={snap.sameFreq} />}
    </>
  }
  return <>
    <p>word1 = "{word1}", word2 = "{word2}"</p>
    <LetterSets word1={word1} word2={word2} />
    <Tallies word1={word1} word2={word2} />
  </>
}
