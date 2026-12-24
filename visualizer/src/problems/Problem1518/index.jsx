import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '1518',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with numBottles and numExchange (JSON)',
  url: 'https://leetcode.com/problems/water-bottles/',
  complexity: 'Each round removes at least one bottle from the empty count, so the simulation runs in O(numBottles) time with O(1) extra space.',
  question: "Count how many water bottles can be drunk when empty bottles can be exchanged for full ones.",
  approaches: [
    { name: "Exchange simulation", intuition: "Drink, count the empties and trade them in until fewer than the exchange rate remain.", time: "O(numBottles)", space: "O(1)" },
  ],
  examples: [
    { label: 'Ten bottles, rate three', input: '{"numBottles":10,"numExchange":3}' },
    { label: 'Seven bottles, rate two', input: '{"numBottles":7,"numExchange":2}' },
    { label: 'One bottle, rate five', input: '{"numBottles":1,"numExchange":5}' },
    { label: 'Equal bottles and rate', input: '{"numBottles":4,"numExchange":4}' },
    { label: 'Sixteen bottles, rate four', input: '{"numBottles":16,"numExchange":4}' },
    { label: 'Sixty bottles, rate five', input: '{"numBottles":60,"numExchange":5}' },
  ],
}

function Tile({ label, value }) {
  return <div style={{ minWidth: 96, padding: '8px 10px', border: '1px solid var(--border)', boxSizing: 'border-box' }}>
    <div style={{ fontSize: 12, opacity: 0.75 }}>{label}</div>
    <div style={{ fontFamily: 'monospace', fontSize: 20 }}>{value}</div>
  </div>
}

const renderVisual = ({ step }) => {
      const { round, drunk, empty, fresh, numExchange } = step.snapshot
      return <>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Tile label="Round" value={round} />
          <Tile label="Drunk so far" value={drunk} />
          <Tile label="Empty bottles" value={empty} />
          <Tile label={`Received (${numExchange} empties each)`} value={fresh} />
        </div>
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

export default function WaterBottles() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p><strong>Recycle the empties:</strong> every exchange returns one full bottle, and that bottle becomes one more empty after it is drunk.</p>
      <p><strong>Keep the remainder:</strong> empties that cannot be traded stay in the count, so the next round starts from empty % numExchange plus the new bottles.</p>
    </>} />
}
