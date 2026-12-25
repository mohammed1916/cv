import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '2037',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Seat and student positions (JSON)',
  url: 'https://leetcode.com/problems/minimum-number-of-moves-to-seat-everyone/',
  complexity: 'O(n log n) time for the two sorts and O(n) for the pairing.',
  question: "Find the fewest moves to seat people so that each seat holds exactly one person.",
  approaches: [
    { name: "Sort and match", intuition: "Sort the seats and the people, then sum the absolute differences of matched pairs.", time: "O(n log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Three students', input: '{"seats":[2,8,5],"students":[6,1,4]}' },
    { label: 'Repeated seats', input: '{"seats":[3,3],"students":[1,6]}' },
    { label: 'Single', input: '{"seats":[9],"students":[2]}' }, { label: "Single student", input: "{\"seats\":[5],\"students\":[9]}" }, { label: "Equal positions", input: "{\"seats\":[3,3],\"students\":[3,3]}" }, { label: "Reversed extremes", input: "{\"seats\":[1,100],\"students\":[100,1]}" }, { label: "Long run: 30 pairs", input: "{\"seats\":[71,90,48,24,90,53,17,25,78,52,91,16,22,5,56,73,29,94,70,17,81,26,33,26,42,13,54,83,55,72],\"students\":[39,14,90,44,99,5,58,94,86,81,94,29,82,87,63,44,7,21,56,99,21,84,75,74,39,68,20,55,74,91]}" },
  ],
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const renderVisual = ({ step }) => {
    const { sortedSeats, sortedStudents, index, moves } = step.snapshot
    return <>
      <table aria-label="Sorted seats and students" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', color: 'var(--text)' }}>
        <thead><tr><th style={{ padding: '2px 8px' }}>rank</th><th style={{ padding: '2px 8px' }}>student</th><th style={{ padding: '2px 8px' }}>seat</th><th style={{ padding: '2px 8px' }}>moves</th></tr></thead>
        <tbody>{sortedSeats.map((s, i) => <tr key={i} style={{ background: i === index ? 'var(--primary-glow)' : 'transparent' }}>
          <td style={{ border: '1px solid var(--border)', padding: '2px 8px', textAlign: 'center' }}>{i}</td>
          <td style={{ border: '1px solid var(--border)', padding: '2px 8px', textAlign: 'center' }}>{sortedStudents[i]}</td>
          <td style={{ border: '1px solid var(--border)', padding: '2px 8px', textAlign: 'center' }}>{s}</td>
          <td style={{ border: '1px solid var(--border)', padding: '2px 8px', textAlign: 'center' }}>{i <= index ? Math.abs(s - sortedStudents[i]) : ''}</td>
        </tr>)}</tbody>
      </table>
      <p>Total moves so far: <strong>{moves}</strong>.</p>
    </>
  }
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ step: run.frames.at(-1) }),
}

export default function MinimumMovesToSeatEveryone() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={() => <p>Matching sorted students with sorted seats means no two walks cross, and the total distance cannot be reduced by any other pairing.</p>}
    />
  )
}
