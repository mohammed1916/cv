// Guided-story scenes for Problem 585. Every beat is one frame from buildTrace, so the
// pictures and numbers always match the solver's real state at that step.
import { buildTrace } from './algorithm.js'

const STATUS_STYLE = {
  pending: { label: 'Not read yet', background: 'var(--surface)', border: '1px solid var(--border)' },
  current: { label: 'Testing', background: 'color-mix(in srgb, var(--accent, #f87171) 25%, var(--surface2))', border: '2px solid var(--accent, #f87171)' },
  include: { label: 'Included', background: 'color-mix(in srgb, var(--success) 35%, var(--surface2))', border: '1px solid var(--success)' },
  exclude: { label: 'Excluded', background: 'var(--surface2)', border: '1px dashed var(--border)' },
}

const TITLES = {
  init: 'Open the table',
  shared_tiv: 'Count each tiv_2015 value',
  unique_location: 'Count each (lat, lon) pair',
  check_row: 'Test one row',
  include: 'Add this row',
  exclude: 'Skip this row',
  done: 'Return the sum',
}

// Narration is written from the frame's numbers, so each sentence names what this step checked.
function narrate(frame, run) {
  const rowCount = run.input.length
  const row = frame.index >= 0 ? run.input[frame.index] : null
  switch (frame.phase) {
    case 'init':
      return `The table has ${rowCount} rows and the running total is ${frame.total}. Nothing has been counted yet.`
    case 'shared_tiv': {
      const shared = Object.keys(frame.tivCounts).filter(k => frame.tivCounts[k] > 1)
      return shared.length
        ? `Every row has been counted by tiv_2015. The values that appear more than once are ${shared.join(', ')}.`
        : 'Every row has been counted by tiv_2015, and no value appears more than once, so no row can pass the first test.'
    }
    case 'unique_location': {
      const unique = Object.keys(frame.locCounts).filter(k => frame.locCounts[k] === 1).length
      return `Every row has been counted by (lat, lon). ${unique} location${unique === 1 ? ' is' : 's are'} held by exactly one row.`
    }
    case 'check_row': {
      const tivCount = frame.tivCounts[row.tiv_2015]
      const locCount = frame.locCounts[`${row.lat},${row.lon}`]
      return `PID ${row.pid} has tiv_2015 ${row.tiv_2015}, which appears in ${tivCount} row${tivCount === 1 ? '' : 's'}, and location (${row.lat}, ${row.lon}), which appears in ${locCount} row${locCount === 1 ? '' : 's'}.`
    }
    case 'include':
      return `Both tests pass for PID ${row.pid}, so its tiv_2016 of ${row.tiv_2016} joins the sum. The running total is now ${frame.total}.`
    case 'exclude':
      return `PID ${row.pid} fails at least one test, so it adds nothing. The running total stays at ${frame.total}.`
    case 'done':
      return `All ${rowCount} rows have been checked. The sum of tiv_2016 for the included rows is ${frame.total}.`
    default:
      return frame.message
  }
}

// One beat per trace frame, in order. Beats carry the full run so the scene can draw the table.
export function getLearningSteps({ scene, run }) {
  if (!scene || !run?.frames?.length) return []
  return run.frames.map((frame, i) => ({
    id: `${scene.id ?? 'scene'}-${i}`,
    title: TITLES[frame.phase] ?? scene.title,
    narration: narrate(frame, run),
    why: frame.why,
    frame,
    run,
  }))
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  const frame = beat?.frame ?? (run ? run.frames.at(-1) : null)
  if (!run || !frame) return <p>Enter valid input to see this scene.</p>
  const rows = run.input
  const tivEntries = Object.entries(frame.tivCounts)
  const locEntries = Object.entries(frame.locCounts)
  return <div className="inv-scene">
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <section aria-label="tiv_2015 counts">
        <h4>tiv_2015 counts (shared when above 1)</h4>
        {tivEntries.length === 0 ? <p>Not counted yet.</p>
          : <p>{tivEntries.map(([value, count]) => <span key={value} style={{ marginRight: 8, fontFamily: 'monospace' }}>{value}: {count}{count > 1 ? ' (shared)' : ''}</span>)}</p>}
      </section>
      <section aria-label="(lat, lon) counts">
        <h4>(lat, lon) counts (unique when exactly 1)</h4>
        {locEntries.length === 0 ? <p>Not counted yet.</p>
          : <p>{locEntries.map(([key, count]) => <span key={key} style={{ marginRight: 8, fontFamily: 'monospace' }}>({key}): {count}{count === 1 ? ' (unique)' : ''}</span>)}</p>}
      </section>
    </div>
    <div role="img" aria-label="Rows and their status" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
      {rows.map((row, i) => {
        const style = STATUS_STYLE[frame.statuses[i]] ?? STATUS_STYLE.pending
        return <div key={row.pid} style={{ minWidth: 96, padding: '4px 8px', fontFamily: 'monospace', boxSizing: 'border-box', color: 'var(--text)', background: style.background, border: style.border }}>
          <div>PID {row.pid}</div>
          <div>2015: {row.tiv_2015}</div>
          <div>2016: {row.tiv_2016}</div>
          <small style={{ fontWeight: 700 }}>{style.label}</small>
        </div>
      })}
    </div>
    <p role="status">Running total: <strong>{frame.total}</strong></p>
    {frame.compare && <p>{frame.compare.left.label}: <strong>{frame.compare.left.value}</strong>. {frame.compare.verdict}</p>}
  </div>
}
