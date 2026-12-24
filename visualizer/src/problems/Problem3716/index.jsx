import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { meta } from './meta'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const ev = (event_id, user_id, event_date, event_type, plan_name, monthly_amount) => ({ event_id, user_id, event_date, event_type, plan_name, monthly_amount })
const input = rows => JSON.stringify({ subscription_events: rows })

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount)',
  url: 'https://leetcode.com/problems/find-churn-risk-customers/',
  complexity: 'O(e log e) to order each user\'s events for the latest-event pick, plus O(e) to gather history, then a sort of the qualifying users.',
  question: 'From a subscription event log, list the users at risk of churning: the latest event is not a cancel, a downgrade appears in their history, the current monthly amount is strictly under half their historical peak, and they have been subscribed for at least 60 days.',
  approaches: [
    { name: 'Latest event, history aggregates, then the four rules', intuition: 'Pick each user\'s newest event with event_id as the same-day tie-break, aggregate the whole history, then keep users who pass all four rules.', time: 'O(e log e)', space: 'O(e)' },
  ],
  examples: [
    {
      label: 'Teaching sample',
      input: input([
        ev(1, 1, '2026-01-01', 'start', 'standard', 40), ev(2, 1, '2026-02-15', 'upgrade', 'premium', 90), ev(3, 1, '2026-03-20', 'downgrade', 'basic', 18),
        ev(4, 2, '2026-01-05', 'start', 'premium', 60), ev(5, 2, '2026-03-10', 'downgrade', 'standard', 30),
        ev(6, 3, '2026-01-01', 'start', 'premium', 60), ev(7, 3, '2026-03-05', 'downgrade', 'basic', 29),
        ev(8, 4, '2026-01-01', 'start', 'standard', 40), ev(9, 4, '2026-03-02', 'downgrade', 'basic', 19),
        ev(10, 5, '2026-01-01', 'start', 'premium', 80), ev(11, 5, '2026-03-01', 'downgrade', 'basic', 30),
        ev(12, 6, '2026-01-01', 'start', 'premium', 80), ev(13, 6, '2026-03-05', 'upgrade', 'premium', 80), ev(14, 6, '2026-03-05', 'downgrade', 'basic', 18),
        ev(15, 7, '2026-01-01', 'start', 'premium', 80), ev(16, 7, '2026-03-05', 'downgrade', 'basic', 18), ev(17, 7, '2026-03-05', 'cancel', null, 0),
        ev(18, 8, '2026-01-01', 'start', 'premium', 80), ev(19, 8, '2026-02-01', 'cancel', null, 0), ev(20, 8, '2026-03-05', 'start', 'basic', 18),
        ev(21, 9, '2026-01-10', 'start', 'premium', 90), ev(22, 9, '2026-02-01', 'downgrade', 'standard', 40), ev(23, 9, '2026-03-20', 'downgrade', 'basic', 15),
      ]),
    },
    { label: 'Exactly 50 percent', input: input([ev(1, 2, '2026-01-05', 'start', 'premium', 60), ev(2, 2, '2026-03-10', 'downgrade', 'standard', 30)]) },
    { label: 'Exactly 60 days', input: input([ev(1, 4, '2026-01-01', 'start', 'standard', 40), ev(2, 4, '2026-03-02', 'downgrade', 'basic', 19)]) },
    { label: 'Same-day tie and cancel', input: input([ev(1, 7, '2026-01-01', 'start', 'premium', 80), ev(2, 7, '2026-03-05', 'downgrade', 'basic', 18), ev(3, 7, '2026-03-05', 'cancel', null, 0)]) },
    { label: 'No downgrade', input: input([ev(1, 8, '2026-01-01', 'start', 'premium', 80), ev(2, 8, '2026-02-01', 'cancel', null, 0), ev(3, 8, '2026-03-05', 'start', 'basic', 18)]) },
  ],
}

function CurrentTable({ table }) {
  return <div style={{ overflowX: 'auto' }} role="region" aria-label="Current rows">
    <table>
      <thead><tr>{table.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{table.rows.length
        ? table.rows.map((row, index) => <tr key={index}>{table.columns.map(column => <td key={column}>{row[column] === null ? '' : String(row[column])}</td>)}</tr>)
        : <tr><td colSpan={table.columns.length}>No rows yet</td></tr>}</tbody>
    </table>
  </div>
}

function StageRail({ phases, active }) {
  return <ol aria-label="SQL stages" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
    {phases.map(phase => <li key={phase.id} aria-current={phase.id === active ? 'step' : undefined}
      style={{ border: '1px solid var(--surface2)', borderRadius: 6, padding: '4px 10px', background: phase.id === active ? 'var(--primary)' : 'var(--surface2)', color: phase.id === active ? 'var(--on-primary, #fff)' : 'var(--text)' }}>
      <strong>{phase.label}</strong>
    </li>)}
  </ol>
}

const renderVisual = ({ step }) => <>
    <StageRail phases={phases} active={step.phase} />
    <CurrentTable table={step.table} />
  </>

const renderReasoning = () => <>
    <p>The latest event is the row with the largest event_date, and event_id breaks same-day ties. A cancel as the latest event removes the user at once.</p>
    <p>The historical peak, the first and last event dates, and the downgrade flag all use the whole history, not only the latest row or the downgrade rows.</p>
    <p>The amount test is written as twice the current amount being below the peak, which keeps the strict 50 percent boundary exact. The duration test is at least 60 days.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function FindChurnRiskCustomers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
