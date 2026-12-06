// Guided-story scenes for Problem 519. Every picture is drawn from the same trace frames the walkthrough uses:
// the matrix cells come from frame.flipped, the virtual slots from frame.total, and the redirections from frame.mapping.
import { phases } from './algorithm.js'

const PHASE_TEXT = {
  init: 'The structure starts with every cell unflipped. It keeps only a count of unflipped cells and an empty mapping, so no matrix is stored.',
  draw: 'A draw picks a slot r from the slots that are still unflipped. The slots 0 to total-1 are the live part of a virtual array, and the cells after them are no longer available.',
  swap: 'The last unflipped slot moves into the gap at r, and mapping[r] records which cell slot r now stands for. This is what makes every later draw a single step.',
  return: 'The cell number is converted to a row and a column, and that cell is returned. It stays marked as flipped until a reset.',
  reset: 'A reset makes every cell available again and clears the mapping, so the virtual array is back to the identity.',
  done: 'Every requested draw has been replayed. Each returned cell is distinct because each one was taken out of the live slots exactly once.',
}

const SLOT_STYLE = {
  live: { background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border)' },
  tail: { background: 'var(--surface)', color: 'var(--text-muted, #888)', border: '1px dashed var(--border)', opacity: 0.55 },
  drawn: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', border: '1px solid var(--primary)', fontWeight: 700 },
}

const CELL_STYLE = {
  free: { background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border)' },
  flipped: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', border: '1px solid var(--primary)', opacity: 0.8 },
  current: { background: 'var(--accent, #f59e0b)', color: '#111', border: '2px solid var(--accent, #f59e0b)', fontWeight: 700 },
}

const cellStyle = { minWidth: 34, padding: '4px 6px', borderRadius: 6, textAlign: 'center', fontFamily: 'monospace', fontSize: 12 }

// The m × n matrix. Flipped cells are filled; the cell just returned is highlighted.
function MatrixGrid({ run, step }) {
  const { m, n } = run.input
  const flipped = new Set(step.flipped)
  const current = step.cell !== null && (step.phase === 'swap' || step.phase === 'return') ? step.cell : -1
  return <figure aria-label={`Matrix ${m} by ${n}`} style={{ margin: '8px 0' }}>
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 40px)`, gap: 4 }}>
      {Array.from({ length: m * n }, (_, cell) => {
        const kind = cell === current ? 'current' : flipped.has(cell) ? 'flipped' : 'free'
        return <span key={cell} aria-label={`row ${Math.floor(cell / n)} column ${cell % n} ${kind === 'free' ? 'unflipped' : 'flipped'}`}
          style={{ ...cellStyle, ...CELL_STYLE[kind], display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <small>[{Math.floor(cell / n)},{cell % n}]</small>
          <strong>{kind === 'free' ? 0 : 1}</strong>
        </span>
      })}
    </div>
    <figcaption>{step.total} of {m * n} cells are still unflipped (value 0).</figcaption>
  </figure>
}

// The virtual array: slots 0 to total-1 are live, the rest are the tail that has been consumed.
// Each live slot shows the cell it stands for; redirected slots show their mapped cell.
function VirtualSlots({ run, step }) {
  const { n } = run.input
  const mapping = new Map(step.mapping)
  const slots = Array.from({ length: run.input.m * n }, (_, slot) => slot)
  const cellOf = slot => (mapping.has(slot) ? mapping.get(slot) : slot)
  return <div aria-label="Virtual array of slots" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {slots.map(slot => {
        const kind = slot === step.r && step.phase !== 'init' && step.phase !== 'reset' ? 'drawn' : slot < step.total ? 'live' : 'tail'
        return <span key={slot} style={{ ...cellStyle, ...SLOT_STYLE[kind] }}>
          <span>{slot}</span>
          <small style={{ display: 'block', fontSize: '0.75em' }}>{slot < step.total ? `→ ${cellOf(slot)}` : 'used'}</small>
        </span>
      })}
    </div>
    <p>{step.mapping.length === 0
      ? 'The mapping is empty, so every live slot i stands for cell i.'
      : `Redirected slots: ${step.mapping.map(([slot, cell]) => `${slot} → ${cell}`).join(', ')}.`}</p>
  </div>
}

// Draw step: the random index r and the range it is drawn from.
function DrawBanner({ step }) {
  if (step.r === null) return null
  return <p aria-label="Draw">Draw r = <output>{step.r}</output> from [0, {step.total}). {step.compare?.verdict}</p>
}

// The returned cells since the last reset, in the order they were returned.
function ReturnedList({ run, step }) {
  const { n } = run.input
  if (!step.flipped.length) return <p><em>No cell has been returned since the last reset.</em></p>
  return <p aria-label="Returned cells">Returned so far: {step.flipped.map(cell => `[${Math.floor(cell / n)}, ${cell % n}]`).join(' ')}</p>
}

// Shows the frame's own explanation next to the picture it describes.
function Scene({ run, frame }) {
  return <>
    <MatrixGrid run={run} step={frame} />
    <VirtualSlots run={run} step={frame} />
    <DrawBanner step={frame} />
    <ReturnedList run={run} step={frame} />
    <p role="status">{frame.why}</p>
  </>
}

// Frames for one phase. The scene for a phase replays each frame of that phase in order.
function framesFor(run, phaseId) {
  return run.frames.filter(frame => frame.phase === phaseId)
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = phases.find(item => item.id === scene.id)
  if (phase) {
    const frames = framesFor(run, phase.id)
    if (frames.length) return frames.map(frame => ({ title: scene.title || phase.label, narration: `${PHASE_TEXT[phase.id]} ${frame.message}`, frame }))
    return [{ title: scene.title || phase.label, narration: PHASE_TEXT[phase.id] }]
  }
  return []
}

export default function LearningScenes({ scene, run, frame }) {
  if (!run) return <p>Enter valid input to begin.</p>
  const phase = phases.find(item => item.id === scene.id)

  if (frame) return <>
    <p>{PHASE_TEXT[frame.phase] ?? scene.title}</p>
    <Scene run={run} frame={frame} />
  </>

  if (phase) {
    const frames = framesFor(run, phase.id)
    if (!frames.length) return <p>{PHASE_TEXT[phase.id]} This step does not run for the current input.</p>
    return <>
      <p>{PHASE_TEXT[phase.id]}</p>
      <ol>{frames.map((item, index) => <li key={index}>
        <p>{item.message}</p>
        <Scene run={run} frame={item} />
      </li>)}</ol>
    </>
  }

  const last = run.frames[run.frames.length - 1]
  return <>
    <p>{scene.title}</p>
    <Scene run={run} frame={last} />
  </>
}
