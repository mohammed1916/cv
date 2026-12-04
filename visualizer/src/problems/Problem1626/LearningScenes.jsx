// Scenes for the guided story. Pictures and text come from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const Row = ({ player, index }) => <tr data-index={index}><td>{index + 1}</td><td>{player.age}</td><td>{player.score}</td></tr>

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>{run.players.length} players, each with an age and a score. The answer is one number.</p>
    <table className="guided-table">
      <thead><tr><th>Player</th><th>Age</th><th>Score</th></tr></thead>
      <tbody>{run.input.ages.map((age, i) => <tr key={i}><td>{i + 1}</td><td>{age}</td><td>{run.input.scores[i]}</td></tr>)}</tbody>
    </table>
  </>
  if (id === 'expected-team') return <p role="status">The best team total for this input is {run.result}.</p>
  if (id === 'sort-players' || id === 'extend-teams' || id === 'report-result') {
    return <table className="guided-table" aria-label="Players sorted by age then score">
      <thead><tr><th>#</th><th>Age</th><th>Score</th></tr></thead>
      <tbody>{run.players.map((player, i) => <Row key={player.id} player={player} index={i} />)}</tbody>
    </table>
  }
  return <p>{scene.title}: see the narration for this step.</p>
}
