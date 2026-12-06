import { getLearningSteps } from './learningSteps'

export { getLearningSteps }

const PHASE_SCENE_IDS = ['grow', 'rot', 'eat', 'done']

// The min-heap of batches, drawn from the frame snapshot. Rows are ordered by rot day; the top row is the next batch eaten.
function BatchHeap({ batches, today }) {
  const sorted = [...batches].sort((a, b) => a.expire - b.expire)
  if (!sorted.length) return <p aria-label="Heap is empty">Heap is empty.</p>
  return <table className="guided-table" aria-label="Heap of batches">
    <thead><tr><th>Heap order</th><th>Rot day</th><th>Apples left</th><th>Status</th></tr></thead>
    <tbody>{sorted.map((b, i) => {
      const rotten = b.expire <= today || b.count === 0
      return <tr key={`${b.expire}-${i}`} style={i === 0 ? { fontWeight: 700 } : undefined}>
        <td>{i === 0 ? 'top' : i}</td><td>{b.expire}</td><td>{b.count}</td>
        <td>{rotten ? 'rotten' : i === 0 ? 'eaten next' : 'fresh'}</td>
      </tr>
    })}</tbody>
  </table>
}

// Shows the batches of the current input, the day being processed and the heap state for that frame.
export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const input = run?.input
  const showsHeap = PHASE_SCENE_IDS.includes(scene?.id)
  return <>
    {input && <table className="guided-table" aria-label="Batches">
      <thead><tr><th>Day</th><th>Apples arriving</th><th>Days fresh</th></tr></thead>
      <tbody>{input.apples.map((apples, day) => <tr key={day}><td>{day}</td><td>{apples}</td><td>{input.days[day]}</td></tr>)}</tbody>
    </table>}
    {beats.map((beat, i) => <figure key={i} aria-label={beat.title} style={{ margin: '8px 0' }}>
      {showsHeap && beat.step && <>
        <p><strong>Day {beat.step.day >= 0 ? beat.step.day : 'end'}</strong>, eaten so far: {beat.step.snapshot.eaten}</p>
        <BatchHeap batches={beat.step.snapshot.batches} today={beat.step.day} />
      </>}
      <p>{beat.narration}</p>
    </figure>)}
  </>
}
