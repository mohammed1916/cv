// Guided-story scenes for Problem 237. Every picture is drawn from the same trace frames the code line describes.
// Scene ids are the trace phases: start, copy, unlink, done. Each scene shows one code line and its effect on the chain.
import { code } from './algorithm';

const PHASE_TEXT = {
  start: 'Only the node to delete is given, so its predecessor cannot be reached. The node is not the tail, so it has a next node.',
  copy: 'The first code line copies the next node value into this node. The next node is still linked after this node.',
  unlink: 'The second code line points this node past its next node. The copied-from node is no longer reachable and drops out of the chain.',
  done: 'Both lines have run, so the chain no longer contains the deleted value and has one node fewer.',
}

// Code line (1-based, as in algorithm.js `code`) that each scene highlights.
const PHASE_LINE = { start: 1, copy: 2, unlink: 3, done: 3 }

// The detached node is the successor, which the copy frame still shows at index target + 1.
function detachedValue(run) {
  const copy = run.frames.find(frame => frame.phase === 'copy')
  if (!copy) return null
  return copy.values[copy.target + 1] ?? null
}

// One step per trace frame that matches the scene's phase, so the narration is tied to the drawn state.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frame = run.frames.find(item => item.phase === scene.id)
  if (!frame) return []
  return [{ title: scene.title, narration: `${PHASE_TEXT[scene.id] ?? ''} ${frame.why}`, frame }]
}

function ChainRow({ values, target, source, ghost, skip }) {
  return <div aria-label="Linked list chain" style={{ display: 'flex', gap: 6, alignItems: 'flex-start', flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, index) => {
      const isTarget = index === target
      const isSource = source !== null && index === source
      const background = isTarget ? '#fee2e2' : isSource ? '#fef9c3' : 'var(--surface)'
      const border = isTarget ? '#dc2626' : isSource ? '#ca8a04' : 'var(--border)'
      const caption = isTarget ? (skip ? 'now holds ' + value : 'delete') : isSource ? 'next (copied)' : ''
      return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 48 }}>
        <span style={{ minWidth: 40, height: 40, lineHeight: '40px', textAlign: 'center', fontWeight: 700, fontFamily: 'monospace', border: `2px solid ${border}`, borderRadius: 6, background, color: 'var(--text)', boxSizing: 'border-box', padding: '0 6px' }}>{value}</span>
        <small style={{ minHeight: 18, color: 'var(--text-muted)', fontSize: 10 }}>{caption}</small>
      </div>
    })}
    <span style={{ alignSelf: 'center', fontSize: 11, color: 'var(--text-muted)' }}>null</span>
    {ghost !== null && ghost !== undefined && <div aria-label="Detached node" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 48, opacity: 0.55 }}>
      <span style={{ minWidth: 40, height: 40, lineHeight: '40px', textAlign: 'center', fontFamily: 'monospace', border: '2px dashed var(--border)', borderRadius: 6, textDecoration: 'line-through', color: 'var(--text)', padding: '0 6px', boxSizing: 'border-box' }}>{ghost}</span>
      <small style={{ fontSize: 10, color: 'var(--text-muted)' }}>no longer linked</small>
    </div>}
  </div>
}

function CodeLines({ code, activeLine }) {
  return <pre aria-label="Pseudocode" style={{ margin: '8px 0', padding: 8, borderRadius: 6, background: 'var(--surface)', border: '1px solid var(--border)', fontSize: 12 }}>
    {code.map((line, index) => {
      const lineNumber = index + 1
      const active = lineNumber === activeLine
      return <div key={index} style={{ fontWeight: active ? 700 : 400, color: active ? 'var(--primary)' : 'var(--text)' }}>{active ? '> ' : '  '}{line}</div>
    })}
  </pre>
}

export default function DeleteNodeLearningScene({ scene, run }) {
  if (!run) return <p>Enter valid input to begin.</p>
  const frame = run.frames.find(item => item.phase === scene.id)
  if (!frame) return <p>{PHASE_TEXT[scene.id] ?? scene.title}</p>
  const activeLine = PHASE_LINE[scene.id]
  const skip = scene.id === 'copy'
  const ghost = scene.id === 'unlink' || scene.id === 'done' ? detachedValue(run) : null

  return <>
    <p>{PHASE_TEXT[scene.id]}</p>
    <ChainRow values={frame.values} target={frame.target} source={scene.id === 'copy' ? frame.source : null} ghost={scene.id === 'unlink' ? ghost : null} skip={skip} />
    {scene.id === 'unlink' && <p>The target now skips past the crossed-out node.</p>}
    {scene.id === 'done' && ghost !== null && <p>The value {ghost} is gone from the chain, as if the target had been removed.</p>}
    <CodeLines code={code} activeLine={activeLine} />
    <p><small>{frame.message}</small></p>
  </>
}
