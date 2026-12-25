import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import OperationLog from '../../components/shared/OperationLog'
import { buildTrace, parseInput, code, python } from './algorithm'

const DENOMS = [20, 50, 100, 200, 500]

const definition = {
  number: '2241',
  phases: [
    { id: 'deposit', label: 'Deposit', description: 'Add the notes to the stock.' },
    { id: 'withdraw', label: 'Withdraw', description: 'Start a withdrawal from the largest note.' },
    { id: 'pick', label: 'Pick', description: 'Use as many of this note as fit the remaining amount.' },
    { id: 'accept', label: 'Hand over', description: 'The amount was paid exactly, so the notes leave the stock.' },
    { id: 'reject', label: 'Reject', description: 'The amount cannot be paid, so nothing changes.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"ops":[{"op":"deposit","counts":[0,0,0,3,1]},{"op":"withdraw","amount":600}]}',
  url: 'https://leetcode.com/problems/design-an-atm-machine/',
  complexity: 'O(1) time per call and O(1) space, since there are five note values.',
  question: "Design an ATM that stores banknotes of five fixed values, supports deposits, and withdraws an amount using the largest notes first.",
  approaches: [
    { name: "Greedy denomination count", intuition: "Keep a count of each note; a withdrawal takes the largest notes first and is refused if it cannot be formed exactly.", time: "O(1) per note type", space: "O(1)" },
  ],
  examples: [
    { label: 'Refused, then kept', input: '{"ops":[{"op":"deposit","counts":[1,0,0,0,0]},{"op":"withdraw","amount":40},{"op":"withdraw","amount":20}]}' },
    { label: 'Greedy refuses 60', input: '{"ops":[{"op":"deposit","counts":[3,1,0,0,0]},{"op":"withdraw","amount":60}]}' },
    { label: 'Two deposits combine', input: '{"ops":[{"op":"deposit","counts":[1,0,0,0,0]},{"op":"deposit","counts":[0,2,0,0,0]},{"op":"withdraw","amount":70}]}' },
    { label: 'Exact total', input: '{"ops":[{"op":"deposit","counts":[2,0,1,0,0]},{"op":"withdraw","amount":140}]}' },
  ],
}

const renderVisual = ({ step }) => <>
    <table aria-label="Notes in the machine">
      <thead><tr>{DENOMS.map(d => <th key={d} scope="col">${d}</th>)}</tr></thead>
      <tbody><tr>{step.counts.map((c, k) => <td key={k} data-current={step.pick === k ? 'true' : undefined}
        style={{ textAlign: 'center', background: step.pick === k ? 'var(--primary)' : 'var(--surface2)', color: step.pick === k ? 'var(--surface)' : 'var(--text)' }}>{c}</td>)}</tr><tr aria-hidden="true">{DENOMS.map((_, k) => <td key={k} style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 12 }}>{step.pick === k ? 'pick' : ''}</td>)}</tr></tbody>
    </table>
    {step.remaining !== null && <output aria-label="Amount still to pay">{`remaining ${step.remaining}`}</output>}
    <OperationLog title="Calls" ops={step.log} current={step.log.length - 1} />
    <p role="status">{step.message}</p>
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

export default function AtmMachine() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
      renderOverview={() => <OverviewVisual />}
    <p>The machine always tries the largest note first. Each note value is used as many times as it fits the remaining amount and the stock allows.</p>
    <p>If something is left at the end, the request is refused and the stock stays unchanged. The greedy order is the rule the problem asks for, not the fewest notes overall.</p>
  </>} />
}
