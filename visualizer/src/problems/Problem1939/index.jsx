import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, sql, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import { edgeExamples } from './learningSteps'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1939',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  sql,
  inputLabel: 'JSON object with confirmations rows [user_id, "YYYY-MM-DD HH:MM:SS", action]',
  url: 'https://leetcode.com/problems/users-that-actively-request-confirmation-messages/',
  complexity: 'O(r²) for the self-join of r rows in this trace; a database answers the same query with an index on (user_id, time_stamp).',
  question: "List the users who sent at least two confirmation requests within a rolling twenty-four-hour window.",
  approaches: [
    { name: "Self join by time window", intuition: "Pair each user's requests and keep pairs at most a day apart.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed users', input: JSON.stringify({ confirmations: edgeExamples.mixed }) },
    { label: 'Exactly one day apart', input: JSON.stringify({ confirmations: edgeExamples.exactDay }) },
    { label: 'One second too late', input: JSON.stringify({ confirmations: edgeExamples.oneSecondOver }) },
    { label: 'Single request', input: JSON.stringify({ confirmations: edgeExamples.noRequests }) },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => <>
      <p>Stage: <strong>{step.stage}</strong></p>
      <table aria-label={`Rows after ${step.stage}`} style={{ borderCollapse: 'collapse' }}>
        <thead><tr>{step.cols.map(c => <th key={c} style={{ padding: '4px 8px', border: '1px solid var(--border)' }}>{c}</th>)}</tr></thead>
        <tbody>
          {step.rows.length === 0 && <tr><td colSpan={step.cols.length}><em>no rows</em></td></tr>}
          {step.rows.map((row, i) => <tr key={i} style={{ background: step.match.includes(row[0]) && step.stage !== 'source' ? 'color-mix(in srgb, var(--success) 14%, transparent)' : 'transparent' }}>
            {row.map((v, k) => <td key={k} style={{ padding: '4px 8px', border: '1px solid var(--border)', fontFamily: 'monospace' }}>{String(v)}</td>)}
          </tr>)}
        </tbody>
      </table>
    </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem1939Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>{storyGuide.strategy}</p>
      </>}
    />
  )
}
