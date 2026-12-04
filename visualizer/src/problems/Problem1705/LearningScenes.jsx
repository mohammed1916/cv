import { getLearningSteps } from './learningSteps'

export { getLearningSteps }

// Shows the batches of the current input and the narration for the scene.
export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const input = run?.input
  return <>
    {input && <table className="guided-table" aria-label="Batches">
      <thead><tr><th>Day</th><th>Apples arriving</th><th>Days fresh</th></tr></thead>
      <tbody>{input.apples.map((apples, day) => <tr key={day}><td>{day}</td><td>{apples}</td><td>{input.days[day]}</td></tr>)}</tbody>
    </table>}
    {beats.map((beat, i) => <p key={i}>{beat.narration}</p>)}
  </>
}
