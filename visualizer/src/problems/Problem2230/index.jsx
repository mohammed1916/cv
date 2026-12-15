import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { meta } from './meta'
import StageStrip from './StageStrip'
import { phases, parseInput, buildTrace, code, python } from './algorithm'

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with purchases ([user_id, time_stamp, amount] rows), start, end and minAmount',
  url: 'https://leetcode.com/problems/the-users-that-are-eligible-for-discount/',
  complexity: 'O(n) time and O(u) space for n purchases and u distinct users, since each purchase is read once. The sample caps the input at 12 rows.',
  question: "Find the users who are eligible for a discount, with at least one purchase that meets the minimum amount.",
  approaches: [
    { name: "Filter then distinct users", intuition: "Keep the qualifying purchases and count each user once.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Sample interval', input: '{"purchases":[[7,10,30],[3,12,15],[7,15,25],[3,40,90],[9,11,20],[7,33,5],[9,18,40],[3,22,10]],"start":10,"end":25,"minAmount":30}' },
    { label: 'Nobody qualifies', input: '{"purchases":[[1,5,10]],"start":1,"end":9,"minAmount":11}' },
    { label: 'Amount equal to minimum', input: '{"purchases":[[2,5,50]],"start":1,"end":9,"minAmount":50}' },
    { label: 'Boundary days', input: '{"purchases":[[4,10,30],[4,25,30],[5,9,30],[5,26,30]],"start":10,"end":25,"minAmount":30}' },
    { label: 'Long run: twelve purchases', input: '{"purchases":[[1,3,40],[2,7,12],[1,11,35],[3,14,50],[2,18,31],[4,20,44],[3,22,8],[1,24,60],[4,26,90],[2,28,33],[5,30,70],[5,12,30]],"start":10,"end":25,"minAmount":30}' },
  ],
}

const cell = { border: '1px solid var(--border)', padding: '4px 8px', color: 'var(--text)' }

const renderVisualStep = ({ run, step }) => {
    const { purchases, start, end, minAmount } = run.input
    const current = step.snapshot.row
    const currentIndex = current ? purchases.findIndex(([user, time, amount]) => user === current.user && time === current.time && amount === current.amount) : -1
    return <>
      <StageStrip phases={phases} step={step} />
      <p>{`Interval ${start} to ${end}; a purchase needs an amount of at least ${minAmount}.`}</p>
      <table aria-label="Purchases" style={{ borderCollapse: 'collapse', color: 'var(--text)' }}>
        <thead><tr><th style={cell}>user_id</th><th style={cell}>time_stamp</th><th style={cell}>amount</th><th style={cell}>in interval</th><th style={cell}>meets minAmount</th></tr></thead>
        <tbody>{purchases.map(([user, time, amount], i) => <tr key={i}
          data-current={i === currentIndex ? 'true' : undefined}
          aria-current={i === currentIndex ? 'step' : undefined}
          style={{ background: i === currentIndex ? 'var(--primary-glow)' : undefined }}>
          <td style={cell}>{user}</td><td style={cell}>{time}</td><td style={cell}>{amount}</td>
          <td style={cell}>{time >= start && time <= end ? 'yes' : 'no'}</td>
          <td style={cell}>{amount >= minAmount ? 'yes' : 'no'}</td>
        </tr>)}</tbody>
      </table>
      <output aria-label="Eligible users">{`Eligible so far: ${step.snapshot.result.length ? step.snapshot.result.join(', ') : 'none'}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function EligibleUsersForDiscount() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A purchase counts only when its time lies inside the interval, with both ends included.</p>
    <p>Among those, a purchase whose amount reaches minAmount makes its user eligible. A user with several such purchases is listed once.</p>
  </>} />
}
