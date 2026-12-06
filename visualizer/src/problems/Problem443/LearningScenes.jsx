// Scenes for the guided story. Each scene draws one phase of the two-pointer trace: the read pointer
// scanning a run, the write pointer placing the character and its count, and the compressed prefix.
import { code } from './algorithm.js'

// Each scene id maps to the trace phase it draws. 'complete' is the story name for the trace phase 'done'.
const PHASE_OF_SCENE = {
  init: 'init',
  'start-run': 'start_group',
  'count-run': 'count_chars',
  'write-char': 'write_char',
  'write-count': 'write_count',
  complete: 'done',
  done: 'done',
}

export function phaseOfScene(sceneId) {
  return PHASE_OF_SCENE[sceneId] ?? null
}

const CELL = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  unread: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.6 },
  run: { background: '#dbeafe', color: '#0f172a', borderColor: '#60a5fa' },
  written: { background: '#ecfdf5', color: '#0f172a', borderColor: '#10b981' },
  wrote: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// The input array. Cells before write hold the compressed prefix, the run is bracketed, and the
// read and write pointers are labelled underneath. Positions at or after read still hold the input.
function PointerStrip({ frame, input }) {
  const n = input.length
  const runFrom = frame.ch === null ? frame.read : frame.runStart
  const inRun = index => frame.ch !== null && index >= runFrom && index < frame.read
  return <div aria-label="Array with read and write pointers" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {input.map((original, index) => {
      const state = index < frame.write ? 'written' : inRun(index) ? 'run' : index >= frame.read ? 'unread' : 'plain'
      const wrote = index === frame.write - 1 && frame.phase === 'write_char'
      const captions = []
      if (index === frame.read && frame.read < n) captions.push('read')
      if (index === frame.write && frame.write < n) captions.push('write')
      return <span key={index} style={{ ...CELL.base, ...CELL[wrote ? 'wrote' : state] }}>
        <span style={{ fontSize: '0.7em' }}>{index}</span>
        <span>{frame.chars[index] ?? original}</span>
        <small style={{ fontSize: '0.7em', minHeight: '1em' }}>{captions.join(' / ')}</small>
      </span>
    })}
  </div>
}

// The compressed prefix alone: chars[0..write-1]. Its length is the value the function returns so far.
function WrittenPrefix({ frame }) {
  if (frame.write === 0) return <p><em>Nothing is written yet.</em></p>
  return <div aria-label="Written prefix" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>
    <span>Written prefix (length {frame.write}):</span>
    {frame.chars.slice(0, frame.write).map((letter, index) => <span key={index} style={{ ...CELL.base, ...CELL[index === frame.write - 1 ? 'wrote' : 'written'] }}>{letter}</span>)}
  </div>
}

// Shows the pseudocode line this frame executes, so the picture and the code line match.
function CodeLine({ frame }) {
  const text = code[frame.activeLine - 1]
  if (!text) return null
  return <p><small>Code line {frame.activeLine}:</small> <code>{text.trim()}</code></p>
}

// Shows what the run looks like at this moment: the character and how many times it has repeated.
function RunSummary({ frame }) {
  if (frame.ch === null) return null
  return <p>Run character <output>{frame.ch}</output>, count so far <output>{frame.count}</output>, read at {frame.read}, write at {frame.write}.</p>
}

// The count of a run of one is skipped, so the write pointer does not move in this frame.
function SkipCount({ frame }) {
  return <p>The run has length {frame.count}, so no count is written and write stays at {frame.write}.</p>
}

function FrameView({ frame, input }) {
  return <section aria-label="Two-pointer state">
    <p>{frame.message}</p>
    <PointerStrip frame={frame} input={input} />
    <WrittenPrefix frame={frame} />
    <RunSummary frame={frame} />
    {frame.phase === 'write_count' && frame.count === 1 ? <SkipCount frame={frame} /> : null}
    <CodeLine frame={frame} />
  </section>
}

// One beat per trace frame of the scene's phase. Narration is the frame's own message and reason.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = phaseOfScene(scene.id)
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${frame.message} ${frame.why}`, frame }))
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return <p>Enter valid input to begin.</p>
  const phase = phaseOfScene(scene.id)
  const frame = beat?.frame ?? run.frames.find(item => item.phase === phase)
  if (!phase || !frame) return <p>This step does not run for the current input.</p>
  return <FrameView frame={frame} input={run.input} />
}
