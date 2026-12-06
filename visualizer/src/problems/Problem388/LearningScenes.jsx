// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Scene ids are the algorithm phases, so each scene shows the frames of one phase.

export const SCENE_STEPS = [
  { id: 'init', title: 'Split and start the table' },
  { id: 'parse', title: 'Read the depth and name' },
  { id: 'file', title: 'Measure a file path' },
  { id: 'update', title: 'Keep the best file path' },
  { id: 'directory', title: 'Extend a directory path' },
  { id: 'complete', title: 'Return the best length' },
]

// Shown frames per scene are capped so a long tree stays readable.
const MAX_FRAMES = 50
// The tree shows only a window of lines around the current line, so long inputs stay small.
const WINDOW = 6

const CELL = {
  base: { fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', gap: 4, alignItems: 'baseline' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  hot: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  changed: { background: 'var(--surface)', color: 'var(--text)', border: '2px solid var(--primary)', fontWeight: 700 },
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

// The file tree as far as the current line, with a window around the line being read.
function TreeWindow({ run, lineIndex, candidate }) {
  const lines = run.input.split('\n')
  const last = lineIndex >= 0 ? lineIndex : -1
  const from = Math.max(0, last - WINDOW + 1)
  const shown = lines.slice(from, Math.max(last + 1, from + 1))
  if (last < 0) return <small>No line has been read yet.</small>
  return <ol aria-label="File tree near the current line" style={{ listStyle: 'none', margin: '6px 0', padding: 0 }}>
    {shown.map((line, offset) => {
      const index = from + offset
      const depth = line.length - line.replace(/^\t+/, '').length
      const name = line.slice(depth)
      const isFile = name.includes('.')
      const current = index === lineIndex
      return <li key={index} style={{ marginLeft: depth * 16, marginBottom: 3 }}>
        <span style={{ ...CELL.base, ...(current ? CELL.hot : CELL.plain), borderStyle: isFile ? 'dashed' : 'solid' }}>
          <small>{isFile ? 'file' : 'dir'}</small>
          <code>{name}</code>
          {current && candidate != null && <small>path {candidate}</small>}
        </span>
      </li>
    })}
  </ol>
}

// Path length by depth. The depth being read is highlighted, and the depth that changed is outlined.
function DepthTable({ frame }) {
  return <div aria-label="Path length by depth" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '6px 0' }}>
    {frame.pathLen.map((length, depth) => {
      const style = depth === frame.changedDepth ? CELL.changed : depth === frame.depth ? CELL.hot : CELL.plain
      return <span key={depth} style={{ ...CELL.base, ...style }}>depth {depth}: {length}</span>
    })}
  </div>
}

function FrameView({ run, frame }) {
  return <li>
    <p>{frame.message}</p>
    <TreeWindow run={run} lineIndex={frame.lineIndex} candidate={frame.candidate} />
    {frame.phase === 'file' && frame.candidate != null && <p>
      Parent path <output>{frame.pathLen[frame.depth]}</output> + name length <output>{frame.name.length}</output> = file path <output>{frame.candidate}</output>
    </p>}
    {frame.compare && <p aria-label="Compare with best">
      {frame.compare.left.label} <output>{frame.compare.left.value}</output> {frame.compare.op} {frame.compare.right.label.toLowerCase()} <output>{frame.compare.right.value}</output>. {frame.compare.verdict}
    </p>}
    {(frame.phase === 'parse' || frame.phase === 'file' || frame.phase === 'directory' || frame.changedDepth != null) && <DepthTable frame={frame} />}
    <p>Best so far: <output>{frame.best}</output></p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const frames = run ? run.frames.filter(frame => frame.phase === scene.id) : []
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const shown = frames.slice(0, MAX_FRAMES)
  return <>
    <ol>{shown.map((frame, index) => <FrameView key={index} run={run} frame={frame} />)}</ol>
    {frames.length > MAX_FRAMES && <p><em>{frames.length - MAX_FRAMES} more step(s) follow the same pattern.</em></p>}
  </>
}
