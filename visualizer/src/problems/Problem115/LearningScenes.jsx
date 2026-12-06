// Scenes for the guided story. Every picture is drawn from frames of the same trace the walkthrough uses.

// Narration for scenes that are not tied to one frame. Each beat is two to four sentences.
const TEXT = {
  'problem-goal': [
    'You are given two strings, s and t. Delete some characters of s, keeping the rest in their original order.',
    'Count how many different choices of deleted positions leave exactly the text t.',
    'Two choices count as different when they keep different positions, even if the resulting text is the same.',
  ],
  'intuition-two-choices': [
    'Reason first: the last character of s is either deleted or kept.',
    'If it is deleted, the answer is the same as for the shorter prefix of s.',
    'If it is kept and it equals the last character of t, it can also finish a match, which adds the ways for the shorter prefixes of both strings.',
  ],
}

// Each implementation scene shows the frames of one table phase from the trace.
const PHASE_OF_SCENE = {
  'impl-start': 'init',
  'impl-base': 'base',
  'impl-visit': 'visit',
  'impl-skip': 'skip',
  'impl-compare': 'compare',
  'impl-match': 'match',
  'impl-done': 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Create a table with a row for each prefix of s and a column for each prefix of t, and fill it with zeros.',
  'impl-base': 'Column 0 is the empty target, which can always be formed in exactly one way, so every row starts with 1.',
  'impl-visit': 'Move to the next cell. Its row is a prefix of s and its column is a prefix of t.',
  'impl-skip': 'The first step of each cell copies the value from the cell above, which counts the ways that skip the last character of s.',
  'impl-compare': 'Compare the last character of the current prefix of s with the last character of the current prefix of t.',
  'impl-match': 'The characters match, so add the value from the diagonal cell, which counts the ways that use this character.',
  'impl-done': 'Every cell is filled, so the bottom-right cell holds the number of ways to spell t from s.',
}

const SCENE_ORDER = ['problem-goal', 'impl-start', 'impl-base', 'impl-visit', 'impl-skip', 'impl-compare', 'impl-match', 'impl-done', 'intuition-two-choices']

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = TEXT[scene.id]
  if (text) return [{ title: scene.title, narration: text.join(' ') }]
  const phase = PHASE_OF_SCENE[scene.id]
  if (!phase) return []
  const frames = run.frames.filter(frame => frame.phase === phase)
  return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
}

export { SCENE_ORDER }

const CELL = {
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
  minWidth: 40, padding: '4px 6px', boxSizing: 'border-box', fontFamily: 'monospace', textAlign: 'center',
  border: '1px solid var(--border)', borderRadius: 4, color: 'var(--text-muted)', background: 'transparent',
}
const HEAD = { ...CELL, fontWeight: 700, color: 'var(--text)', background: 'var(--surface)' }

// The full table as it stands in one frame. The current cell is outlined, and when a match is being
// added, the diagonal cell that supplies the extra ways is shaded.
function DpTable({ s, t, frame }) {
  const { table, cell } = frame
  const source = cell && frame.matches ? { i: cell.i - 1, j: cell.j - 1 } : null
  return <div role="table" aria-label="Distinct subsequence table" style={{ overflowX: 'auto' }}>
    <div role="row" style={{ display: 'flex', gap: 3 }}>
      <span role="columnheader" style={HEAD}>s \ t</span>
      <span role="columnheader" style={HEAD}>ε</span>
      {[...t].map((ch, j) => <span key={j} role="columnheader" style={{ ...HEAD, background: cell && cell.j === j + 1 ? 'color-mix(in srgb, var(--primary) 20%, var(--surface))' : HEAD.background }}>{ch}</span>)}
    </div>
    {table.map((row, i) => <div role="row" key={i} style={{ display: 'flex', gap: 3, marginTop: 3 }}>
      <span role="rowheader" style={{ ...HEAD, background: cell && cell.i === i ? 'color-mix(in srgb, var(--primary) 20%, var(--surface))' : HEAD.background }}>{i === 0 ? 'ε' : s[i - 1]}</span>
      {row.map((value, j) => {
        const current = cell && cell.i === i && cell.j === j
        const used = source && source.i === i && source.j === j
        const style = {
          ...CELL,
          color: value > 0 ? 'var(--text)' : CELL.color,
          fontWeight: value > 0 ? 600 : 400,
          background: current ? 'color-mix(in srgb, var(--primary) 30%, var(--surface))' : used ? 'color-mix(in srgb, var(--success) 25%, var(--surface))' : CELL.background,
          outline: current ? '2px solid var(--primary)' : 'none',
        }
        return <span key={j} role="cell" style={style}>{value}</span>
      })}
    </div>)}
  </div>
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run) return <p role="status">Enter valid input to see this scene.</p>
  const frame = beat?.frame
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const s = [...run.input.s], t = [...run.input.t]
  const { cell, compare } = frame
  return <>
    {cell && <p><code>dp[{cell.i}][{cell.j}]</code>: first {cell.i} of s against first {cell.j} of t.</p>}
    <DpTable s={s} t={t} frame={frame} />
    {compare && <p role="status">{compare.left.label} = <strong>{compare.left.value}</strong>, {compare.right.label} = <strong>{compare.right.value}</strong>: {compare.verdict}</p>}
    {frame.phase === 'done' && <p role="status">Answer: <strong>{run.result}</strong></p>}
    <p role="status">{beat.narration}</p>
  </>
}
