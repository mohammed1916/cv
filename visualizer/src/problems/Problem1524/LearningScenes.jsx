// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'

export { getLearningSteps }

function RowChips({ values, activeIndex = -1 }) {
  return <div className="guided-learning__pieces">{values.map((value, i) => <span key={i} className="guided-learning__piece" data-tone={value % 2 ? 'odd' : 'even'} data-active={i === activeIndex ? 'true' : undefined}>
    {i + 1}: {value} ({value % 2 ? 'odd' : 'even'})
  </span>)}</div>
}

export default function LearningScenes({ scene, run }) {
  const arr = run.input.arr
  if (scene.id.startsWith('impl-')) {
    const beats = getLearningSteps({ scene, run })
    return <>
      <RowChips values={arr} activeIndex={beats.length ? (beats.at(-1).step.snapshot.index ?? -1) : -1} />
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
