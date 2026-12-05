// Scenes for the guided story. Pictures are drawn from the authored teaching examples or from the trace of the current run.
import { edgeExamples, teachingExample, scoreSplits } from './learningSteps'
import { buildTrace } from './algorithm'
export { getLearningSteps } from './learningSteps'

const chip = (active = false) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6,
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
  color: 'var(--text)',
})

const cellBase = {
  width: 26, textAlign: 'center', fontFamily: 'monospace', padding: '3px 0', borderRadius: 6,
}

// The string as cells. With cut > 0 a divider marks the split: cells the score counts are filled
// (a 0 on the left, a 1 on the right), and the cell at current has a heavy border.
function SplitStrip({ text, cut = 0, current = -1 }) {
  const chars = [...text]
  const items = []
  chars.forEach((c, i) => {
    if (cut > 0 && i === cut) {
      items.push(<span key="divider" aria-hidden="true" style={{ width: 4, borderRadius: 2, background: 'var(--text)' }} />)
    }
    const onLeft = cut > 0 && i < cut
    const counted = cut > 0 && (onLeft ? c === '0' : c === '1')
    const focus = i === current
    items.push(<span key={i} style={{
      ...cellBase,
      border: focus ? '2px solid var(--text)' : '1px solid var(--border)',
      fontWeight: focus || counted ? 700 : 400,
      background: counted ? 'var(--primary)' : onLeft ? 'var(--surface2)' : 'var(--surface)',
      color: counted ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>{c}</span>)
  })
  const name = cut > 0 ? `String ${text}, cut after ${cut}` : `String ${text}`
  return <div aria-label={name} style={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'stretch', justifyContent: 'center' }}>
    {items}
  </div>
}

function Key() {
  return <small>Filled cells are counted: zeros on the left and ones on the right. The bar divides the two parts.</small>
}

// Every split of the string, drawn as a cut, with its score beneath the best row in bold.
function SplitTable({ text }) {
  const rows = scoreSplits(text)
  const best = rows.length ? Math.max(...rows.map(row => row.score)) : 0
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    {rows.map(row => <div key={row.cut} style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
      <SplitStrip text={text} cut={row.cut} />
      <span style={{ fontFamily: 'monospace', color: 'var(--text)', fontWeight: row.score === best ? 700 : 400 }}>
        {`cut after ${row.cut}: ${row.zeros} zeros + ${row.ones} ones = ${row.score}`}
      </span>
    </div>)}
    <Key />
    <output aria-label="Best score for this example">{`Best score: ${best}`}</output>
  </div>
}

// A bar per split: the bar length is the score, and the caption gives the best score so far.
function ScoreBars({ rows }) {
  const top = rows.reduce((m, row) => Math.max(m, row.score), 0)
  return <div aria-label="Score for each split" style={{ display: 'grid', gap: 4, justifyItems: 'start' }}>
    {rows.map(row => <div key={row.cut} style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'monospace', color: 'var(--text)' }}>
      <span style={{ minWidth: 100 }}>{`cut after ${row.cut}`}</span>
      <span aria-hidden="true" style={{
        display: 'inline-block', height: 12, width: row.score * 14, borderRadius: 3,
        border: '1px solid var(--border)', background: row.score === top ? 'var(--primary)' : 'var(--surface2)',
      }} />
      <span>{`score ${row.score}, best so far ${row.best}`}</span>
    </div>)}
  </div>
}

// Long inputs: the runs of equal characters as blocks, with the best cut marked between them.
function RunBlocks({ text, cut }) {
  const runs = []
  for (const c of text) {
    const last = runs[runs.length - 1]
    if (last && last.c === c) last.n += 1
    else runs.push({ c, n: 1 })
  }
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label={`Input as runs, ${text.length} characters`} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
      {runs.map((run, i) => <span key={i} style={{ ...chip(run.c === '1'), padding: '6px 10px' }}>{`${run.n} x ${run.c}`}</span>)}
    </div>
    <output aria-label="Best cut">{`Best cut: after position ${cut}`}</output>
  </div>
}

// The possible cuts sit in the gaps between characters. The gap before the first and after the last are not allowed.
function GapRow({ text }) {
  const chars = [...text]
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label="Possible cut positions" style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
      <span style={{ fontFamily: 'monospace', color: 'var(--text)' }}>not allowed</span>
      {chars.flatMap((c, i) => {
        const cell = <span key={`c${i}`} style={{ ...cellBase, width: 22, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }}>{c}</span>
        if (i === chars.length - 1) return [cell]
        return [cell, <span key={`g${i}`} style={chip(true)}>{`cut ${i + 1}`}</span>]
      })}
      <span style={{ fontFamily: 'monospace', color: 'var(--text)' }}>not allowed</span>
    </div>
    <small>The gap before the first character and the gap after the last would leave one part empty, so only the gaps between characters count.</small>
  </div>
}

// The forbidden cut at position 0: the left part is empty, so every one in the string would be counted.
function ForbiddenCut({ text }) {
  const ones = [...text].filter(c => c === '1').length
  return <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
    <SplitStrip text={text} cut={0} />
    <output aria-label="Forbidden cut">{`cut after 0 is not allowed: an empty left part would score ${ones}`}</output>
  </div>
}

// One row per score frame of the trace: the cut, then the two counts and the running best.
function FrameStrips({ text }) {
  const frames = buildTrace(text).frames.filter(frame => frame.phase === 'score')
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    {frames.map(frame => <div key={frame.snapshot.current} style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
      <SplitStrip text={text} cut={frame.snapshot.current + 1} current={frame.snapshot.current} />
      <span style={{ fontFamily: 'monospace', color: 'var(--text)' }}>
        {`zeros ${frame.snapshot.zerosLeft} + ones ${frame.snapshot.onesRight} = ${frame.snapshot.score}, best ${frame.snapshot.best}`}
      </span>
    </div>)}
  </div>
}

// The counts for each cut as a row of chips, which is all the sweep has to keep.
function CounterTrack({ text }) {
  const frames = buildTrace(text).frames.filter(frame => frame.phase === 'score')
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <SplitStrip text={text} />
    <ol aria-label="Two running counts" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0, margin: 0, justifyContent: 'center' }}>
      {frames.map(frame => <li key={frame.snapshot.current} style={chip(frame.snapshot.score === frame.snapshot.best)}>
        {`cut ${frame.snapshot.current + 1}: zeros ${frame.snapshot.zerosLeft}, ones ${frame.snapshot.onesRight}`}
      </li>)}
    </ol>
  </div>
}

// The zeros up to each position and the ones from each position, with the score a cut there would give.
function PrefixTable({ text }) {
  const chars = [...text]
  const zeros = chars.map((_, i) => chars.slice(0, i + 1).filter(c => c === '0').length)
  const ones = chars.map((_, i) => chars.slice(i).filter(c => c === '1').length)
  const cell = { ...cellBase, width: 34, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }
  const label = { textAlign: 'right', fontFamily: 'monospace', paddingRight: 8, color: 'var(--text)', whiteSpace: 'nowrap' }
  return <table aria-label="Prefix zeros and suffix ones" style={{ borderCollapse: 'separate', borderSpacing: 3, margin: '0 auto' }}>
    <tbody>
      <tr><th scope="row" style={label}>string</th>{chars.map((c, i) => <td key={i} style={cell}>{c}</td>)}</tr>
      <tr><th scope="row" style={label}>zeros up to here</th>{zeros.map((v, i) => <td key={i} style={cell}>{v}</td>)}</tr>
      <tr><th scope="row" style={label}>ones from here</th>{ones.map((v, i) => <td key={i} style={cell}>{v}</td>)}</tr>
      <tr><th scope="row" style={label}>score if cut here</th>{chars.map((_, i) => <td key={i} style={cell}>{i < chars.length - 1 ? zeros[i] + ones[i + 1] : '-'}</td>)}</tr>
    </tbody>
  </table>
}

// Brute force: every cut recounts its two parts, so each cut reads the whole string.
function RecountRows({ text }) {
  const rows = scoreSplits(text)
  const reads = rows.length * text.length
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    {rows.map(row => <div key={row.cut} style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
      <SplitStrip text={text} cut={row.cut} />
      <span style={{ fontFamily: 'monospace', color: 'var(--text)' }}>{`recount: ${text.length} characters read`}</span>
    </div>)}
    <output aria-label="Characters read in total">{`Total characters read: ${reads}`}</output>
  </div>
}

// Caption for the step from the first cut to the second: the character that crosses the cut.
function MoveCaption({ text }) {
  const crossed = text[1]
  const effect = crossed === '0' ? 'the zeros on the left go up by one' : 'the ones on the right go down by one'
  return <output aria-label="Crossing character">{`Moving the cut past ${crossed} (position 2): ${effect}.`}</output>
}

// Implementation beat: the cut and the counts after this operation, read from the trace frame.
function StepState({ step, text }) {
  const snap = step.snapshot ?? {}
  const current = snap.current ?? -1
  const cut = current >= 0 ? current + 1 : 0
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <SplitStrip text={text} cut={cut} current={current} />
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Running counts">
      {snap.total !== undefined && <span style={chip()}>ones in string {snap.total}</span>}
      <span style={chip()}>zeros left {snap.zerosLeft}</span>
      <span style={chip()}>ones right {snap.onesRight}</span>
      <span style={chip(true)}>best {snap.best}</span>
      {snap.score !== null && snap.score !== undefined && <span style={chip()}>this split {snap.score}</span>}
    </div>
  </div>
}

// The best cut of a run: the first split whose score equals the result.
function bestCutOf(text) {
  const trace = buildTrace(text)
  const frame = trace.frames.find(item => item.phase === 'score' && item.snapshot.score === trace.result)
  return frame ? frame.snapshot.current + 1 : 0
}

function scoreRowsOf(text) {
  return buildTrace(text).frames
    .filter(frame => frame.phase === 'score')
    .map(frame => ({ cut: frame.snapshot.current + 1, score: frame.snapshot.score, best: frame.snapshot.best }))
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const current = run?.input ?? teachingExample
  if (id === 'input-output') return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <SplitStrip text={current} />
    <small>{`${current.length} characters, so ${current.length - 1} possible cuts.`}</small>
  </div>
  if (id === 'expected-answer') return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <SplitStrip text={current} cut={bestCutOf(current)} />
    <output aria-label="Expected answer">{String(run?.result ?? '')}</output>
  </div>
  if (id === 'split-rule') return <SplitTable text={teachingExample} />
  if (id === 'nonempty-rule') return <GapRow text={teachingExample} />
  if (id === 'edge-minimum-length') return <SplitTable text={edgeExamples.minimum} />
  if (id === 'edge-all-zeros') return <SplitTable text={edgeExamples.allZeros} />
  if (id === 'edge-all-ones') return <SplitTable text={edgeExamples.allOnes} />
  if (id === 'edge-zero-answer') return <SplitTable text={edgeExamples.zeroAnswer} />
  if (id === 'edge-forbidden-empty-left') return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <ForbiddenCut text={edgeExamples.forbiddenEmptyLeft} />
    <SplitTable text={edgeExamples.forbiddenEmptyLeft} />
  </div>
  if (id === 'edge-alternating-bits') return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <ScoreBars rows={scoreRowsOf(edgeExamples.alternating)} />
    <output aria-label="Best score for this example">{`Best score: ${buildTrace(edgeExamples.alternating).result}`}</output>
  </div>
  if (id === 'edge-largest-input') return <RunBlocks text={edgeExamples.largest} cut={bestCutOf(edgeExamples.largest)} />
  if (id === 'moving-cut') return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <FrameStrips text={teachingExample} />
    <MoveCaption text={teachingExample} />
  </div>
  if (id === 'running-counts') return <FrameStrips text={teachingExample} />
  if (id === 'keep-best') return <ScoreBars rows={scoreRowsOf(edgeExamples.alternating)} />
  if (id === 'brute-force') return <RecountRows text={teachingExample} />
  if (id === 'prefix-arrays') return <PrefixTable text={teachingExample} />
  if (id === 'running-sweep') return <CounterTrack text={teachingExample} />
  if (id === 'chosen-strategy') {
    const n = teachingExample.length
    return <table aria-label="Method comparison" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', color: 'var(--text)' }}>
      <thead><tr><th style={chip()}>method</th><th style={chip()}>time</th><th style={chip()}>extra storage</th><th style={chip()}>{`work on ${teachingExample}`}</th></tr></thead>
      <tbody>
        <tr><td style={chip()}>brute force</td><td style={chip()}>O(n squared)</td><td style={chip()}>none</td><td style={chip()}>{`${(n - 1) * n} characters read`}</td></tr>
        <tr><td style={chip()}>prefix arrays</td><td style={chip()}>O(n)</td><td style={chip()}>O(n)</td><td style={chip()}>{`${2 * n} values stored`}</td></tr>
        <tr><td style={chip(true)}>running sweep</td><td style={chip(true)}>O(n)</td><td style={chip(true)}>two integers</td><td style={chip(true)}>{`${n - 1} count updates`}</td></tr>
      </tbody>
    </table>
  }
  if (beat?.step) return <StepState step={beat.step} text={current} />
  return null
}
