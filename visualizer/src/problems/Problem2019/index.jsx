import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '2019',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Expression and student answers (JSON)',
  url: 'https://leetcode.com/problems/the-score-of-students-solving-math-expression/',
  complexity: 'Interval DP over the operands: O(m^3) pairings, with value sets that stay small for single digits here.',
  question: "Compute the total score of students' answers to a math expression, using scoring rules for correct and close answers.",
  approaches: [
    { name: "Interval DP over possible values", intuition: "For each sub-expression, collect every value it can evaluate to, then compare with the answers.", time: "O(n^3)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Mixed operators', input: '{"s":"4+2*3","answers":[10,14,8,0]}' },
    { label: 'Five plus one times two', input: '{"s":"5+1*2","answers":[7,12,0]}' },
  ],
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const renderVisual = ({ step }) => {
    const { s, answers, correct, wrongOrder, grade, points } = step.snapshot
    return <>
      <p>Expression <strong>{s}</strong>; correct value <strong>{correct}</strong>.</p>
      <div aria-label="Values reachable in wrong orders" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
        {wrongOrder.length ? wrongOrder.map(v => <span key={v} style={{ border: '1px solid var(--border)', borderRadius: 4, padding: '1px 6px', fontFamily: 'monospace', color: 'var(--text)' }}>{v}</span>) : <em style={{ color: 'var(--text-muted)' }}>not computed yet</em>}
      </div>
      <table aria-label="Answers and points" style={{ borderCollapse: 'collapse', marginTop: 8, color: 'var(--text)' }}>
        <tbody>{answers.map((a, i) => {
          const pts = grade ? grade[i] : null
          return <tr key={i}>
            <td style={{ border: '1px solid var(--border)', padding: '2px 8px', fontFamily: 'monospace' }}>{a}</td>
            <td style={{ border: '1px solid var(--border)', padding: '2px 8px' }}>{pts === null ? '' : `${pts} point${pts === 1 ? '' : 's'}`}</td>
          </tr>
        })}</tbody>
      </table>
      {points !== null && <p>Total points: <strong>{points}</strong>.</p>}
    </>
  }
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ step: run.frames.at(-1) }),
}

export default function ScoreOfStudents() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={() => <p>Points go to the correct answer first. Any answer reachable by applying the operators in some other order earns 2 points, which is found by combining neighbouring groups in every possible way.</p>}
    />
  )
}
