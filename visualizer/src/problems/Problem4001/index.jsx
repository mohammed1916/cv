import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'stamp', label: 'Timestamp', description: 'Pick the next timestamp and read each series at or after it.' },
    { id: 'done', label: 'Complete', description: 'Report the aggregated series.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Two series (JSON object with series1 and series2)',
  url: 'https://leetcode.com/problems/aggregate-two-time-series/',
  complexity: 'O(n + m) after sorting the timestamps. The visualization caps each series at 8 entries.',
  question: "Merge two timestamped series, filling each missing value from the next later timestamp.",
  approaches: [
    { name: "Two-pointer merge", intuition: "Walk both series with two pointers and borrow each missing value from the next later timestamp.", time: "O(n + m) after sorting", space: "O(n + m)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"series1":[[3,2],[6,4]],"series2":[[1,1],[6,3]]}' },
    { label: 'Example 3', input: '{"series1":[[2,5],[7,1]],"series2":[[7,4]]}' },
    { label: "Single pair each", input: '{"series1":[[1,5]],"series2":[[1,5]]}' },
    { label: "Equal timestamps across series", input: '{"series1":[[2,3],[4,3]],"series2":[[2,3],[4,3]]}' },
    { label: "Largest timestamp and value", input: '{"series1":[[1000000000,1000000000]],"series2":[[1,1]]}' },
    { label: "Long run: 8 points each", input: '{"series1":[[1,708],[38,709],[75,709],[112,710],[149,710],[186,710],[223,711],[260,711]],"series2":[[2,743],[43,744],[84,744],[125,744],[166,745],[207,745],[248,745],[289,746]]}' },
  ],
}

// The entry each series contributes at timestamp t: the first entry at or after t, or none once the series has ended.
function pointerFor(series, t) {
  if (t === null || t === undefined) return -1
  return series.findIndex(([stamp]) => stamp >= t)
}

function SeriesRow({ label, series, t, pointerRole }) {
  const pointer = pointerFor(series, t)
  return <IndexedSequence label={label} length={series.length} active={pointer}
    valueAt={index => `${series[index][0]}: ${series[index][1]}`}
    roleAt={index => index === pointer ? `${pointerRole} · ${series[index][0] === t ? 'exact match' : 'next later entry'}` : index < pointer || (pointer < 0 && t !== null && series[index][0] < t) ? 'passed' : ''} />
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
    <SeriesRow label="series1 (timestamp: value); l is its pointer" series={run.input.series1} t={step.t} pointerRole="l" />
    <SeriesRow label="series2 (timestamp: value); r is its pointer" series={run.input.series2} t={step.t} pointerRole="r" />
    <table aria-label="Aggregated series">
      <thead><tr><th>Timestamp</th><th>Sum</th></tr></thead>
      <tbody>{step.result.map(([t, sum]) => <tr key={t}><td>{t}</td><td>{sum}</td></tr>)}</tbody>
      <caption>{`${run.input.series1.length} + ${run.input.series2.length} input entries`}</caption>
    </table>
    {step.t !== null && step.t !== undefined && <output aria-label="Current timestamp">{`Timestamp ${step.t}: series 1 contributes ${step.v1}, series 2 contributes ${step.v2}`}</output>}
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

export default function AggregateTwoTimeSeries() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Both series are sorted, so two pointers can walk through the timestamps once.</p>
    <p>A missing timestamp takes the value of the next later entry in that series, and 0 once a series has no later entry.</p>
  </>} />
}
