// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'

export { getLearningSteps }

function RowChips({ values, activeIndex = -1 }) {
  return <div className="guided-learning__pieces">{values.map((value, i) => <span key={i} className="guided-learning__piece" data-tone={value % 2 ? 'odd' : 'even'} data-active={i === activeIndex ? 'true' : undefined}>
    {i + 1}: {value} ({value % 2 ? 'odd' : 'even'})
  </span>)}</div>
}

// Prefix parity after each value, computed from the same input the trace reads.
function prefixParities(arr) {
  let running = 0
  return arr.map(value => {
    running = (running + value) % 2
    return running
  })
}

// The row of values with each prefix parity under it. Cells up to the current index are processed.
// Counters show how many earlier prefixes of each parity are stored at this frame.
function ParityBoard({ arr, snapshot, phase }) {
  const parities = prefixParities(arr)
  const current = snapshot.index ?? (phase === 'done' ? arr.length - 1 : -1)
  const counted = phase === 'start' ? -1 : current
  return <div aria-label="Parity board" className="guided-learning__board" style={{ display: 'grid', gap: 8, margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {arr.map((value, i) => <span key={i} style={{
        minWidth: 46, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
        border: '1px solid var(--border)', borderWidth: i === current ? 3 : 1,
        background: i <= counted ? 'var(--surface)' : 'transparent', opacity: i <= counted ? 1 : 0.45,
      }}>
        <div>{value}</div>
        {i <= counted && <div data-tone={parities[i] ? 'odd' : 'even'}>prefix {parities[i] ? 'odd' : 'even'}</div>}
        <div>{i === current ? '^ now' : ''}</div>
      </span>)}
    </div>
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <span className="guided-learning__piece" data-tone="even">even prefixes stored: {snapshot.even}</span>
      <span className="guided-learning__piece" data-tone="odd">odd prefixes stored: {snapshot.odd}</span>
      <span className="guided-learning__piece">added this step: {snapshot.added ?? 0}</span>
      <strong>total: {snapshot.total}</strong>
    </div>
  </div>
}

export default function LearningScenes({ scene, run }) {
  const arr = run.input.arr
  if (scene.id.startsWith('impl-')) {
    const beats = getLearningSteps({ scene, run })
    const last = beats.length ? beats.at(-1).step : null
    return <>
      {last && <ParityBoard arr={arr} snapshot={last.snapshot} phase={last.phase} />}
      <table className="guided-table">
        <thead><tr><th>Step</th><th>Value</th><th>Parity</th><th>Added</th><th>Total</th></tr></thead>
        <tbody>{beats.map((beat, i) => <tr key={i}>
          <td>{beat.step.phase}</td>
          <td>{beat.step.snapshot.value ?? '-'}</td>
          <td>{beat.step.snapshot.parity ? 'odd' : 'even'}</td>
          <td>{beat.step.snapshot.added ?? 0}</td>
          <td>{beat.step.snapshot.total}</td>
        </tr>)}</tbody>
      </table>
    </>
  }
  if (EDGE_EXAMPLES[scene.id]) return <RowChips values={EDGE_EXAMPLES[scene.id]} />
  return <RowChips values={arr} />
}
