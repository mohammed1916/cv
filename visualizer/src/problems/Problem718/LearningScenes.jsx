// Guided-story scenes for Maximum Length of Repeated Subarray. Every picture is drawn from a frame of
// buildTrace, so the compared values, the run-length table, the diagonal source cell and the best run
// match the solver exactly.
import { buildTrace } from './algorithm.js'

// storyGuide.json lists generic phases (start/inspect/update/done) that do not match the trace phases
// (start/match/break/done), so the scene ids used here are declared and exported explicitly.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are looking for' },
  { id: 'intuition-diagonal', title: 'Why runs live on diagonals' },
  { id: 'build-start', title: 'Start with an empty border' },
  { id: 'build-fill', title: 'Fill the table one pair at a time' },
  { id: 'build-match', title: 'Equal values extend the diagonal run' },
  { id: 'build-break', title: 'Different values cut the run' },
  { id: 'done', title: 'Read the largest cell' },
  { id: 'edge-none', title: 'The arrays share no value' },
  { id: 'edge-repeat', title: 'Repeated equal values' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We have two lists of numbers. We want the length of the longest unbroken block of values that appears, in the same order, inside both lists. Gaps are not allowed: the block must be contiguous in each list.',
  'intuition-diagonal': 'Reason first: suppose a shared block ends at position i of the first list and position j of the second. Removing its last element leaves a shared block ending at i - 1 and j - 1. So if we store, for every pair (i, j), how long the shared block ending there is, each cell only needs the cell up and to the left of it. Equal values add one to that diagonal neighbour; different values mean no shared block ends here, so the cell is 0. The answer is the largest cell anywhere, because the best block can end at any pair.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-none': { input: { nums1: [1, 3, 5], nums2: [2, 4] }, answer: 0 },
  'edge-repeat': { input: { nums1: [5, 5, 2], nums2: [2, 5, 5, 5] }, answer: 2 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

function narrate(frame, run) {
  const { nums1, nums2 } = run.input
  if (frame.phase === 'start') {
    return `The table has ${nums1.length + 1} rows and ${nums2.length + 1} columns. Row 0 and column 0 stand for "before the first element", so they stay 0. We will visit all ${nums1.length * nums2.length} real pairs, row by row.`
  }
  if (frame.phase === 'match') {
    const i = frame.row, j = frame.column
    const prev = frame.table[i - 1][j - 1]
    const grew = frame.bestEnd && frame.bestEnd[0] === i && frame.bestEnd[1] === j
    return `Row ${i} uses nums1[${i - 1}] = ${nums1[i - 1]} and column ${j} uses nums2[${j - 1}] = ${nums2[j - 1]}. They are equal, so we take the diagonal cell (${i - 1}, ${j - 1}), which holds ${prev}, and add one: cell (${i}, ${j}) becomes ${frame.table[i][j]}.${grew ? ` That is a new best run of ${frame.best}.` : ` The best run stays ${frame.best}.`}`
  }
  if (frame.phase === 'break') {
    const i = frame.row, j = frame.column
    return `nums1[${i - 1}] = ${nums1[i - 1]} and nums2[${j - 1}] = ${nums2[j - 1]} are different, so no shared block can end at this pair. Cell (${i}, ${j}) is set to 0, and any diagonal run passing through here is cut. The best run stays ${frame.best}.`
  }
  const m = nums1.length, n = nums2.length
  const where = frame.bestEnd
    ? ` It ends at cell (${frame.bestEnd[0]}, ${frame.bestEnd[1]}), so the shared block is nums1[${frame.bestEnd[0] - frame.best}..${frame.bestEnd[0] - 1}] = [${nums1.slice(frame.bestEnd[0] - frame.best, frame.bestEnd[0]).join(', ')}].`
    : ' No pair ever matched, so no shared block exists.'
  return `All ${m} rows and ${n} columns are filled. The answer is the largest cell in the whole table, ${frame.result}, not necessarily the bottom-right cell (which holds ${frame.table[m][n]}).${where}`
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
  if (id === 'build-start') return beatsFor(frames.filter(f => f.phase === 'start'), title, run)
  if (id === 'build-fill') return beatsFor(frames.filter(f => f.phase === 'match' || f.phase === 'break'), title, run)
  if (id === 'build-match') return beatsFor(frames.filter(f => f.phase === 'match'), title, run)
  if (id === 'build-break') return beatsFor(frames.filter(f => f.phase === 'break'), title, run)
  if (id === 'done') return beatsFor(frames.filter(f => f.phase === 'done'), title, run)
  // Unknown scene id: show the whole trace so the scene is never empty.
  return beatsFor(frames, title, run)
}

const MAX_CELLS = 16
const MAX_BEATS = 24

function Sequence({ label, values, active }) {
  const shown = values.slice(0, MAX_CELLS * 2)
  return <div>
    <div style={{ fontSize: 12, opacity: 0.8 }}>{label}</div>
    <div role="img" aria-label={`${label} with the compared index highlighted`} style={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
      {shown.map((v, i) => {
        const now = active === i
        return <div key={i} style={{ minWidth: 26, textAlign: 'center', border: '1px solid currentColor', padding: '1px 3px', background: now ? 'var(--primary, #0891b2)' : 'transparent', color: now ? '#fff' : 'inherit' }}>
          <div style={{ fontSize: 10, opacity: 0.7 }}>{i}</div>
          <div>{v}</div>
        </div>
      })}
    </div>
    {values.length > shown.length && <p><em>Showing the first {shown.length} of {values.length} values.</em></p>}
  </div>
}

function RunTable({ frame, input }) {
  const { nums1, nums2 } = input
  // Window the table around the active cell so large inputs stay readable.
  const rows = frame.table.length, cols = frame.table[0].length
  const r0 = Math.max(0, Math.min(frame.row - Math.floor(MAX_CELLS / 2), rows - MAX_CELLS))
  const c0 = Math.max(0, Math.min(frame.column - Math.floor(MAX_CELLS / 2), cols - MAX_CELLS))
  const rIdx = Array.from({ length: Math.min(rows, MAX_CELLS) }, (_, k) => r0 + k)
  const cIdx = Array.from({ length: Math.min(cols, MAX_CELLS) }, (_, k) => c0 + k)
  const isSource = (r, c) => frame.sources.some(([sr, sc]) => sr === r && sc === c)
  const best = frame.bestEnd
  const bestRun = (r, c) => best && frame.best > 0 && r - c === best[0] - best[1] && r <= best[0] && r > best[0] - frame.best
  const cellStyle = (r, c) => {
    const active = frame.phase !== 'start' && frame.phase !== 'done' && r === frame.row && c === frame.column
    const background = active ? 'var(--primary, #0891b2)' : isSource(r, c) ? '#fde68a' : (frame.phase === 'done' && bestRun(r, c)) ? '#bbf7d0' : (r === 0 || c === 0) ? 'rgba(127,127,127,0.12)' : 'transparent'
    return { minWidth: 22, textAlign: 'center', border: '1px solid rgba(127,127,127,0.4)', background, color: active ? '#fff' : 'inherit', fontWeight: active || isSource(r, c) ? 700 : 400 }
  }
  return <div>
    <table aria-label="Run length ending at each pair" style={{ borderCollapse: 'collapse', fontSize: 12 }}>
      <thead><tr><th></th>{cIdx.map(c => <th key={c} style={{ minWidth: 22 }}>{c === 0 ? '-' : nums2[c - 1]}</th>)}</tr></thead>
      <tbody>{rIdx.map(r => <tr key={r}>
        <th>{r === 0 ? '-' : nums1[r - 1]}</th>
        {cIdx.map(c => <td key={c} style={cellStyle(r, c)}>{frame.table[r][c]}</td>)}
      </tr>)}</tbody>
    </table>
    {(rows > MAX_CELLS || cols > MAX_CELLS) && <p><em>Showing rows {rIdx[0]}–{rIdx[rIdx.length - 1]} and columns {cIdx[0]}–{cIdx[cIdx.length - 1]} of the table.</em></p>}
  </div>
}

function BeatView({ beat, input }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <Sequence label="nums1 (rows)" values={input.nums1} active={frame.phase === 'match' || frame.phase === 'break' ? frame.row - 1 : null} />
    <Sequence label="nums2 (columns)" values={input.nums2} active={frame.phase === 'match' || frame.phase === 'break' ? frame.column - 1 : null} />
    <RunTable frame={frame} input={input} />
    <p>Best run so far: <output>{frame.best}</output></p>
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  const shown = pictured.slice(0, MAX_BEATS)
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{shown.map((beat, index) => <BeatView key={index} beat={beat} input={(beat.run ?? run).input} />)}</ol>
    {pictured.length > shown.length && <p><em>Showing the first {shown.length} of {pictured.length} steps of this scene.</em></p>}
  </>
}
