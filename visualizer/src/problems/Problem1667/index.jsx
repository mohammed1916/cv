import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { examples } from './learningSteps'

const definition = {
  number: '1667',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Rows as JSON: [{"user_id": integer, "name": letters}, ...]',
  url: 'https://leetcode.com/problems/fix-names-in-a-table/',
  complexity: 'Teaching model of the SQL rewrite: one pass over the rows plus a sort by user_id. The rows here are JavaScript objects, not a database table.',
  question: 'Fix the capitalisation of user names in a table and sort the rows by user id.',
  intuition: 'Each name depends only on its own letters, so every row can be rewritten independently. Sorting by user_id then gives the required order.',
  approaches: [
    { name: 'Capitalise and sort', intuition: 'Capitalise the first letter of each name, lowercase the rest, and sort by id.', time: 'O(n log n)', space: 'O(n)' },
  ],
  examples: examples.map(({ label, input }) => ({ label, input })),
}

export default function FixNamesInTable() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => {
      const { index, output, original, fixed } = step.snapshot
      return <>
        <table aria-label="Input rows" style={{ fontFamily: 'monospace', borderCollapse: 'collapse', marginBottom: 12 }}>
          <thead><tr><th>user_id</th><th>name as stored</th></tr></thead>
          <tbody>{run.input.map((row, i) => <tr key={row.user_id} style={{ background: i === index ? 'var(--surface2)' : 'transparent' }}>
            <td>{row.user_id}</td><td>{row.name}</td></tr>)}</tbody>
        </table>
        <table aria-label="Output rows" style={{ fontFamily: 'monospace', borderCollapse: 'collapse' }}>
          <thead><tr><th>user_id</th><th>name</th></tr></thead>
          <tbody>{output.length === 0 ? <tr><td colSpan={2}>empty</td></tr> : output.map(row => <tr key={row.user_id}>
            <td>{row.user_id}</td><td>{row.name}</td></tr>)}</tbody>
        </table>
        {fixed && <p>{original} becomes {fixed}.</p>}
      </>;
    }}
    renderReasoning={() => <>
      <p><strong>Rewrite:</strong> the first character is uppercased and the rest lowercased, so every name uses the same casing.</p>
      <p><strong>Order:</strong> the result is sorted by user_id, the only ordering the task asks for.</p>
    </>} />;
}
