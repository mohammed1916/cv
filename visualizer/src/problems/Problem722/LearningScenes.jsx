// Guided-story scenes for Remove Comments. Every picture is a frame produced by buildTrace,
// so the block flag, the carried text and the output list match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json yet, so the ids are declared here and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'What we must produce' },
  { id: 'intuition-one-flag', title: 'One flag is enough: is a block comment open?' },
  { id: 'scan-start', title: 'Start outside any comment' },
  { id: 'block-opens', title: 'A /* opens a block comment' },
  { id: 'line-kept', title: 'A line with code left is kept' },
  { id: 'line-dropped', title: 'A line with nothing left is dropped' },
  { id: 'done', title: 'Return the remaining lines' },
  { id: 'edge-block-joins-lines', title: 'A block across lines joins the code around it' },
  { id: 'edge-overlapping-markers', title: 'Markers are read left to right, two characters at a time' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We get a program as a list of text lines and must hand back the same program with every comment removed. There are two kinds: // hides the rest of its own line, and /* ... */ hides everything between the markers, possibly over several lines. A line that has no characters left afterwards is left out of the answer entirely.',
  'intuition-one-flag': 'Reason first: at any character we only need to know one thing, whether we are inside a block comment. Inside one, only the closing */ matters and every other character, including //, is ignored. Outside one, /* opens a block, // ends the line, and anything else is real code that we copy into a buffer. Because a block can swallow the end of one line and the start of another, the buffer is only flushed at a line end where no block is open.',
}

// Authored edge inputs (not from the problem statement). Each expected result is checked against the solver.
const EDGE_CASES = {
  'edge-block-joins-lines': { input: ['x = 1; /* start', 'still hidden', 'end */ y = 2;'], result: ['x = 1;  y = 2;'] },
  'edge-overlapping-markers': { input: ['p/*/q', 'r*/s', '// gone'], result: ['ps'] },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const outputText = output => (output.length ? output.map(line => JSON.stringify(line)).join(', ') : 'nothing yet')

// Narration combines the trace's own reason (frame.why) with the state the frame records.
function narrate(frame) {
  if (frame.phase === 'start') return frame.why
  if (frame.phase === 'block') {
    const carried = frame.kept ? ` The code read so far on this stretch, "${frame.kept}", is held in the buffer until the block closes and the line can finish.` : ' The buffer is empty, so nothing waits to be joined.'
    return `${frame.why}${carried}`
  }
  if (frame.phase === 'emit' || frame.phase === 'drop') return `${frame.why} Output so far: ${outputText(frame.output)}.`
  if (frame.phase === 'done') return `${frame.why} Final answer: ${outputText(frame.result ?? frame.output)}.`
  return frame.message
}

function beatsFor(frames, title, extra = {}) {
  return frames.map(frame => ({ title, narration: narrate(frame), frame, ...extra }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, result } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (JSON.stringify(trace.result) !== JSON.stringify(result)) {
      throw new Error(`Edge scene ${id} expects ${JSON.stringify(result)}, solver gives ${JSON.stringify(trace.result)}`)
    }
    return beatsFor(trace.frames.filter(f => f.phase !== 'start'), title, { run: trace })
  }
  const frames = run?.frames ?? []
  const pick = phase => beatsFor(frames.filter(f => f.phase === phase), title)
  switch (id) {
    case 'scan-start': return pick('start')
    case 'block-opens': return pick('block')
    case 'line-kept': return pick('emit')
    case 'line-dropped': return pick('drop')
    case 'done': return pick('done')
    // Unknown scene id: show the whole run so the scene is never empty.
    default: return beatsFor(frames, title)
  }
}

const cell = { border: '1px solid var(--border)', padding: '4px 8px', fontFamily: 'monospace', color: 'var(--text)', textAlign: 'left', verticalAlign: 'top' }

// Status of each source line, read from the frames of this run up to the shown frame.
// Lines fully inside a block produce no frame, so a passed line without a verdict was swallowed by a block.
function lineRows(run, frame) {
  const source = run?.input ?? []
  const frames = run?.frames ?? []
  const upto = frames.indexOf(frame)
  const rows = source.map(text => ({ text, status: null, kept: '' }))
  for (let k = 0; k <= upto; k++) {
    const f = frames[k]
    if (!rows[f.line]) continue
    if (f.phase === 'emit') rows[f.line] = { ...rows[f.line], status: 'kept', kept: f.kept }
    if (f.phase === 'drop') rows[f.line] = { ...rows[f.line], status: 'dropped', kept: '' }
  }
  const reached = frame.phase === 'start' ? -1 : frame.line
  return rows.map((row, i) => {
    if (row.status) return row
    if (i < reached || (i === reached && frame.phase === 'done')) return { ...row, status: 'inside block' }
    if (i === reached) return { ...row, status: frame.phase === 'block' ? 'block opened here' : 'reading' }
    return { ...row, status: 'not read yet' }
  })
}

function CountCheck({ compare }) {
  if (!compare) return null
  return <p role="note" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}: {compare.verdict}
  </p>
}

function BeatPicture({ beat, run }) {
  const { frame } = beat
  const source = beat.run ?? run
  const rows = lineRows(source, frame)
  const reached = frame.phase === 'start' ? -1 : frame.line
  return <figure style={{ margin: 0 }}>
    <figcaption><strong>{frame.message}</strong></figcaption>
    {rows.length > 0 && <table aria-label="Source lines and their verdicts" style={{ borderCollapse: 'collapse', width: '100%', margin: '8px 0' }}>
      <thead><tr><th style={cell}>line</th><th style={cell}>source</th><th style={cell}>verdict</th><th style={cell}>kept text</th></tr></thead>
      <tbody>{rows.map((row, i) => <tr key={i} data-line={i} style={{
        background: i === reached && frame.phase !== 'done' ? 'var(--surface2)' : 'transparent',
        opacity: row.status === 'not read yet' ? 0.5 : 1,
      }}>
        <td style={cell}>{i}</td>
        <td style={cell}><code style={{ whiteSpace: 'pre-wrap' }}>{row.text}</code></td>
        <td style={cell}>{row.status}</td>
        <td style={cell}><code style={{ whiteSpace: 'pre-wrap' }}>{row.kept}</code></td>
      </tr>)}</tbody>
    </table>}
    <CountCheck compare={frame.compare} />
    <p>
      Block comment: <output>{frame.inBlock ? 'open' : 'closed'}</output>
      {frame.phase === 'block' && <> · buffer: <output><code>{JSON.stringify(frame.kept ?? '')}</code></output></>}
    </p>
    <p>Output ({frame.output.length} line{frame.output.length === 1 ? '' : 's'}):</p>
    <ol start={1} aria-label="Output lines" style={{ fontFamily: 'monospace', margin: 0 }}>
      {frame.output.map((line, i) => <li key={i}><code style={{ whiteSpace: 'pre-wrap' }}>{JSON.stringify(line)}</code></li>)}
    </ol>
  </figure>
}

// Renders the beat chosen by the guided journey; falls back to listing every beat of the scene.
export default function LearningScenes({ scene, run, beat }) {
  if (beat) {
    return <section>
      <h3>{beat.title ?? sceneTitle(scene ?? {})}</h3>
      {beat.run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
      {beat.frame && <BeatPicture beat={beat} run={run} />}
      <p>{beat.narration}</p>
    </section>
  }
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  return <section>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{beats.map((item, index) => <li key={index} style={{ marginBottom: 12 }}>
      {item.frame && <BeatPicture beat={item} run={run} />}
      <p>{item.narration}</p>
    </li>)}</ol>
  </section>
}
