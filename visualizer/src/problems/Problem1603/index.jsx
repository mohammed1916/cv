import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { EXAMPLES } from './learningSteps'

const definition = {
  number: '1603',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with slots and cars (JSON)',
  url: 'https://leetcode.com/problems/design-parking-system/',
  complexity: 'O(1) per request and O(1) space: three counters, one per car type.',
  question: 'Track available parking spaces for big, medium and small cars.',
  intuition: 'Keep one counter per car type and let each request touch only the counter for its own type.',
  approaches: [
    { name: 'Three counters', intuition: 'Keep one counter per car type and decrement it when a car parks.', time: 'O(1)', space: 'O(1)' },
  ],
  examples: EXAMPLES.map((input, index) => ({ label: `Example ${index + 1}`, input })),
}

const NAMES = ['', 'big', 'medium', 'small']

const renderVisual = ({ step }) => {
  const { left, type, verdict, answers } = step.snapshot
  return <>
    <div role="img" aria-label="Free slots per car type" style={{ display: 'flex', gap: 12 }}>
      {left.map((count, index) => <div key={index} data-type={index + 1} style={{
        minWidth: 90, padding: 8, textAlign: 'center', fontFamily: 'monospace', boxSizing: 'border-box',
        border: `${type === index + 1 ? 2 : 1}px solid ${type === index + 1 ? 'var(--text)' : 'var(--border)'}`,
        background: type === index + 1 && verdict === false ? 'color-mix(in srgb, var(--error) 25%, transparent)' : type === index + 1 && verdict ? 'color-mix(in srgb, var(--success) 25%, transparent)' : 'transparent',
        color: 'var(--text)',
      }}><div>{NAMES[index + 1]}</div><strong>{count}</strong><small> free</small></div>)}
    </div>
    <p>{type ? `Request type: ${NAMES[type]}` : 'No request is being checked.'}</p>
    <p>Answers so far: {answers.length ? answers.map(a => a ? 'true' : 'false').join(', ') : 'none'}</p>
    <p style={{ color: 'var(--text-muted)' }}>Each request only reads and changes the counter for its own type.</p>
  </>
}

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

export default function ParkingSystem() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p><strong>Exact type only:</strong> a request is compared with the counter for its own type and no other.</p>
      <p><strong>Rejection changes nothing:</strong> a full type returns false and leaves all three counters as they were.</p>
      <p><strong>Edge notes:</strong> a type with no spaces rejects its own requests, spare spaces of one type cannot serve a different type, and a counter that reaches zero stops exactly there.</p>
    </>} />
}
