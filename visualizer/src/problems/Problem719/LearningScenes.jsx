// Guided-story scenes for the kth smallest pair distance. Every picture is drawn from a buildTrace frame:
// the search range, the probed distance, the per-right window and the pair count all come from the solver.
import { buildTrace } from './algorithm.js'

// This folder has no storyGuide.json, so the scene ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are looking for' },
  { id: 'intuition-monotone', title: 'Why we can guess a distance instead of listing pairs' },
  { id: 'search-start', title: 'Sort and set the distance range' },
  { id: 'search-count', title: 'Probe a distance and count the pairs inside it' },
  { id: 'done', title: 'The range collapses to the answer' },
  { id: 'edge-duplicates', title: 'Repeated values give distance zero' },
  { id: 'edge-single-pair', title: 'Only one pair exists' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'Take every way of choosing two different positions from the list and write down how far apart their values are. Line all of those gaps up from smallest to largest; we want the gap that sits in position k of that line. Listing every pair would cost a number of steps that grows with the square of the list length, so we look for something faster.',
  'intuition-monotone': 'Reason first: pick any distance d and ask how many pairs have a gap of at most d. Making d larger can only let more pairs in, never fewer. So the counts rise as d rises, and the answer is the first d whose count reaches k. A rising yes/no question like that can be binary searched. After sorting, counting the pairs for one d takes a single sweep: for each right index, slide a left index forward until the gap fits; every index between them pairs with the right one.',
}

// Authored edge inputs (not taken from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-duplicates': { input: { nums: [4, 9, 4, 12], k: 1 }, answer: 0 },
  'edge-single-pair': { input: { nums: [8, 3], k: 1 }, answer: 5 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

function startNarration(frame, run) {
  const a = frame.sorted
  return `Sorting puts the ${a.length} values in order, so the widest gap is the last value minus the first: ${a[a.length - 1]} - ${a[0]} = ${frame.hi}. The answer must lie somewhere from 0 to ${frame.hi}, and we look for the ${run.input.k}th smallest gap.`
}

function countNarration(frame, run) {
  const k = run.input.k
  const widest = frame.windows.reduce((best, row) => (row.added > best.added ? row : best), frame.windows[0])
  const detail = widest && widest.added > 0
    ? ` The largest window ends at index ${widest.right}: indices ${widest.left} to ${widest.right - 1} each pair with it, adding ${widest.added}.`
    : ' No two values are that close, so every window adds nothing.'
  const move = frame.enough
    ? `That reaches k = ${k}, so the answer is at most ${frame.mid} and hi moves down to ${frame.mid}.`
    : `That is fewer than k = ${k}, so the answer is larger than ${frame.mid} and lo moves up to ${frame.mid + 1}.`
  return `The range is [${frame.lo}, ${frame.hi}] and its midpoint is ${frame.mid}. Sweeping the windows from left to right counts ${frame.count} pair${frame.count === 1 ? '' : 's'} with a gap of at most ${frame.mid}.${detail} ${move}`
}

function doneNarration(frame, run) {
  return `lo and hi both equal ${frame.result}, so only one distance is left. It is the smallest distance with at least ${run.input.k} pairs inside it, which makes ${frame.result} the ${run.input.k}th smallest gap.`
}

function narrate(frame, run) {
  if (frame.phase === 'start') return startNarration(frame, run)
  if (frame.phase === 'count') return countNarration(frame, run)
  return doneNarration(frame, run)
}

function beatsFor(frames, title, run) {
  return frames.map(frame => ({ title, narration: narrate(frame, run), frame }))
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
  if (id === 'search-start') return beatsFor(frames.filter(f => f.phase === 'start'), title, run)
  if (id === 'search-count') return beatsFor(frames.filter(f => f.phase === 'count'), title, run)
  if (id === 'done') return beatsFor(frames.filter(f => f.phase === 'done'), title, run)
  // Unknown scene id: show the whole search so the scene is never empty.
  return beatsFor(frames, title, run)
}

const MAX_CELLS = 40
const cellBase = { minWidth: 32, textAlign: 'center', border: '1px solid var(--border)', borderRadius: 4, padding: '2px 4px', fontFamily: 'monospace', color: 'var(--text)' }

// Number line of candidate distances: the live range is shaded and the probe is outlined.
function RangeBar({ frame, max }) {
  const span = Math.max(1, max)
  const pct = v => `${(v / span) * 100}%`
  return <div role="img" aria-label={`Distance range from ${frame.lo} to ${frame.hi}${frame.mid != null ? `, probing ${frame.mid}` : ''}`} style={{ margin: '8px 0' }}>
    <div style={{ position: 'relative', height: 18, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 4 }}>
      <div style={{ position: 'absolute', left: pct(frame.lo), width: `calc(${pct(frame.hi - frame.lo)} + 4px)`, top: 0, bottom: 0, background: 'color-mix(in srgb, var(--primary) 30%, transparent)' }} />
      {frame.mid != null && <div style={{ position: 'absolute', left: pct(frame.mid), top: -3, bottom: -3, width: 3, background: frame.enough ? 'var(--primary)' : 'var(--text)' }} />}
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'monospace', fontSize: 12, color: 'var(--text-muted)' }}>
      <span>0</span>
      <span>lo {frame.lo} · hi {frame.hi}{frame.mid != null ? ` · mid ${frame.mid}` : ''}</span>
      <span>{max}</span>
    </div>
  </div>
}

// Sorted values. For a count frame, the window of the right index with the most pairs is highlighted.
function SortedStrip({ frame }) {
  const a = frame.sorted
  const rows = frame.windows ?? []
  const focus = rows.reduce((best, row) => (best == null || row.added > best.added ? row : best), null)
  return <div>
    <div role="img" aria-label="Sorted values" style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
      {a.slice(0, MAX_CELLS).map((v, i) => {
        const isRight = focus && i === focus.right
        const inWindow = focus && i >= focus.left && i < focus.right
        return <div key={i} style={{ ...cellBase, background: isRight ? 'var(--primary)' : inWindow ? 'color-mix(in srgb, var(--primary) 25%, transparent)' : 'var(--surface)', color: isRight ? 'var(--on-primary, #fff)' : 'var(--text)' }}>
          <div style={{ fontSize: 10, opacity: 0.7 }}>{i}</div>
          <div>{v}</div>
        </div>
      })}
    </div>
    {a.length > MAX_CELLS && <p><em>Showing the first {MAX_CELLS} of {a.length} sorted values.</em></p>}
  </div>
}

// For each right index: where the left pointer stopped and how many pairs it added.
function WindowTable({ frame }) {
  const rows = frame.windows.slice(0, MAX_CELLS)
  return <table style={{ borderCollapse: 'collapse', fontFamily: 'monospace', fontSize: 12 }}>
    <thead><tr><th>right</th><th>a[right]</th><th>left</th><th>a[left]</th><th>pairs added</th></tr></thead>
    <tbody>{rows.map(row => <tr key={row.right} style={{ fontWeight: row.added > 0 ? 700 : 400 }}>
      <td>{row.right}</td><td>{frame.sorted[row.right]}</td><td>{row.left}</td><td>{frame.sorted[row.left]}</td><td>{row.added}</td>
    </tr>)}</tbody>
    <tfoot><tr><td colSpan={4}>total within {frame.mid}</td><td>{frame.count}</td></tr></tfoot>
  </table>
}

function BeatView({ beat, run }) {
  const { frame } = beat
  const a = frame.sorted
  const max = a[a.length - 1] - a[0]
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <RangeBar frame={frame} max={max} />
    <SortedStrip frame={frame} />
    {frame.phase === 'count' && <>
      <WindowTable frame={frame} />
      <p><output>{frame.count}</output> {frame.enough ? '≥' : '<'} k = {run.input.k}: {frame.compare.verdict}</p>
    </>}
    {frame.phase === 'done' && <p>Answer <output>{frame.result}</output></p>}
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
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} run={beat.run ?? run} />)}</ol>
  </>
}
