import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Draws the folder depth as a column of levels: main folder at the bottom, one box per level above it.
// The depth shown is the snapshot depth of the latest frame in the scene, so the picture matches the code line.
function DepthColumn({ depth, kind }) {
  const levels = Math.min(depth, 8)
  return <figure aria-label={`Folder depth ${depth}`} style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 3, width: 180 }}>
      <span style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', fontFamily: 'monospace' }}>main (depth 0)</span>
      {Array.from({ length: levels }, (_, i) => <span key={i} style={{
        padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace',
        background: i === levels - 1 && kind === 'down' ? 'var(--primary)' : 'var(--surface)',
        color: i === levels - 1 && kind === 'down' ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>level {i + 1}</span>)}
      {depth > 8 && <small>and {depth - 8} more levels</small>}
    </div>
    <figcaption>{kind === 'up' ? 'A parent step removes the top level.' : kind === 'stay' ? 'A "./" step leaves the levels as they are.' : kind === 'down' ? 'A child step adds one level on top.' : 'Levels above the main folder after this step.'}</figcaption>
  </figure>
}

// Scene picture: the depth column for the last frame in this scene, plus the entries with the focused ones highlighted.
export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const focus = new Set(beats.map(beat => beat.step?.index).filter(index => index >= 0))
  const logs = run?.input ?? []
  const last = beats.map(beat => beat.step).filter(Boolean).at(-1)
  return <>
    {beats.map((beat, k) => <p key={k}>{beat.narration}</p>)}
    {run && last && <DepthColumn depth={last.snapshot?.depth ?? 0} kind={last.kind ?? last.phase} />}
    {logs.length > 0 && <div className="guided-learning__pieces" aria-label="Log entries">
      {logs.map((log, i) => <span key={i} className="guided-learning__piece" data-focus={focus.has(i) || undefined}>{log}</span>)}
    </div>}
    {run && <p>Depth after the last entry: <strong>{run.result}</strong></p>}
  </>
}
