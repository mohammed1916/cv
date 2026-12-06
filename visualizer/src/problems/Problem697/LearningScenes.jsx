// Guided-story scenes for Degree of an Array. Every picture is drawn from a frame of buildTrace,
// so the highlighted index, the count/first/last table and the final spans match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. storyGuide.json lists generic phases that do not match the trace (start/record/done),
// so the scene ids used here are declared and exported explicitly.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are looking for' },
  { id: 'intuition-span', title: 'Why first and last positions are enough' },
  { id: 'build-start', title: 'Start with an empty table' },
  { id: 'build-record', title: 'Record one index at a time' },
  { id: 'done', title: 'Pick the shortest span among the most frequent values' },
  { id: 'edge-distinct', title: 'Every value appears once' },
  { id: 'edge-tie', title: 'Two values tie for the top count' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'The degree of a list is how many times its most common value appears. We want the length of the shortest unbroken stretch of the list whose own degree is just as high as the whole list\'s degree.',
  'intuition-span': 'Reason first: to keep the degree, the stretch must contain every copy of at least one most-common value. The tightest stretch holding all copies of a value starts at its first appearance and ends at its last. So one pass that remembers, for each value, its count, first index and last index is all we need; afterwards we compare spans of the values that reach the top count.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-distinct': { input: [6, 2, 9, 4], answer: 1 },
  'edge-tie': { input: [8, 5, 8, 3, 3, 5, 0], answer: 2 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

function startNarration(frame, run) {
  return `The table of counts, first indices and last indices is empty. The scan will visit all ${run.input.length} index(es) from left to right, touching exactly one row each time.`
}

function recordNarration(frame) {
  const row = frame.info.find(e => e.value === frame.value)
  if (frame.isNew) return `Index ${frame.index} holds ${frame.value}, which has not appeared before. A new row starts with count 1, and both its first and last index are ${frame.index}.`
  return `Index ${frame.index} holds ${frame.value} again. Its count rises to ${row.count}; its first index stays at ${row.first}, and its last index moves forward to ${frame.index}, so its span is now ${row.last - row.first + 1}.`
}

function doneNarration(frame) {
  const shown = frame.candidates.slice(0, 6)
  const extra = frame.candidates.length - shown.length
  const list = shown.map(c => `${c.value} (indices ${c.first} to ${c.last}, span ${c.span})`).join('; ') + (extra > 0 ? `; and ${extra} more` : '')
  const tie = frame.candidates.length > 1 ? `${frame.candidates.length} values share the top count ${frame.degree}: ${list}. The shortest of these spans wins.` : `Only one value reaches the top count ${frame.degree}: ${list}.`
  return `Every index is recorded, so the degree is ${frame.degree}. ${tie} The answer is ${frame.best}.`
}

function beatsFor(frames, title, run) {
  return frames.map(frame => ({
    title,
    narration: frame.phase === 'start' ? startNarration(frame, run) : frame.phase === 'record' ? recordNarration(frame) : doneNarration(frame),
    frame,
  }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return beatsFor(trace.frames, title, trace).map(beat => ({ ...beat, run: trace }))
  }
  if (!run) return []
  const frames = run.frames ?? []
  if (id === 'build-start') return beatsFor(frames.filter(f => f.phase === 'start'), title, run)
  if (id === 'build-record') return beatsFor(frames.filter(f => f.phase === 'record'), title, run)
  if (id === 'done') return beatsFor(frames.filter(f => f.phase === 'done'), title, run)
  // Unknown scene id: show the whole scan so the scene is never empty.
  return beatsFor(frames, title, run)
}

const MAX_CELLS = 40

function ArrayStrip({ input, frame }) {
  const shown = input.slice(0, MAX_CELLS)
  const winners = frame?.phase === 'done' ? frame.candidates.filter(c => c.span === frame.best) : []
  const winner = winners[0]
  const currentRow = frame?.phase === 'record' ? frame.info.find(e => e.value === frame.value) : null
  return <div>
    <div role="img" aria-label="Array with the current index highlighted" style={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
      {shown.map((v, i) => {
        const now = frame?.index === i
        const inCurrentSpan = currentRow && i >= currentRow.first && i <= currentRow.last && input[i] === frame.value
        const inWinner = winner && i >= winner.first && i <= winner.last
        const background = now ? 'var(--primary, #0d9488)' : inWinner ? '#c8e6c9' : inCurrentSpan ? '#b2dfdb' : 'transparent'
        return <div key={i} style={{ minWidth: 30, textAlign: 'center', border: '1px solid currentColor', padding: '2px 4px', background, color: now ? '#fff' : 'inherit', fontWeight: inWinner && input[i] === winner.value ? 700 : 400 }}>
          <div style={{ fontSize: 10, opacity: 0.7 }}>{i}</div>
          <div>{v}</div>
        </div>
      })}
    </div>
    {input.length > MAX_CELLS && <p><em>Showing the first {MAX_CELLS} of {input.length} values.</em></p>}
  </div>
}

function InfoTable({ frame }) {
  if (!frame.info.length) return <p>Table: empty.</p>
  const top = frame.degree
  return <table>
    <thead><tr><th>value</th><th>count</th><th>first</th><th>last</th><th>span</th></tr></thead>
    <tbody>{frame.info.slice(0, MAX_CELLS).map(e => {
      const touched = frame.phase === 'record' && e.value === frame.value
      const atTop = top !== null && e.count === top
      return <tr key={e.value} style={{ fontWeight: touched || atTop ? 700 : 400, background: touched ? '#b2dfdb' : atTop ? '#c8e6c9' : 'transparent' }}>
        <td>{e.value}</td><td>{e.count}</td><td>{e.first}</td><td>{e.last}</td><td>{e.last - e.first + 1}</td>
      </tr>
    })}</tbody>
  </table>
}

function BeatView({ beat, input }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <ArrayStrip input={input} frame={frame} />
    <InfoTable frame={frame} />
    {frame.phase === 'done' && <p>Degree <output>{frame.degree}</output>; shortest span <output>{frame.best}</output></p>}
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} input={(beat.run ?? run).input} />)}</ol>
  </>
}
