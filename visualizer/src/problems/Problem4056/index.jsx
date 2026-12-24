import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IntervalView from '../../components/shared/IntervalView'
import { intervalView } from '../../components/shared/intervalModel.js'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'pair', label: 'Pair', description: 'Check whether this pair of intervals shares a point.' },
    { id: 'done', label: 'Complete', description: 'Report the number of intersecting pairs.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Intervals (JSON object with intervals)',
  url: 'https://leetcode.com/problems/number-of-intersecting-interval-pairs-i/',
  complexity: 'O(n²) time and O(1) extra space. The visualization caps input at 12 intervals.',
  question: "Count the pairs of closed intervals that share at least one point, including a shared endpoint.",
  approaches: [
    { name: "Pairwise check", intuition: "Check each pair of intervals for overlap, including endpoints.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"intervals":[[1,2],[2,3],[3,4]]}' },
    { label: 'Example 2', input: '{"intervals":[[1,5],[2,4],[3,6]]}' },
    { label: "Identical single points", input: "{\"intervals\":[[5,5],[5,5]]}" },
    { label: "Full-range twins", input: "{\"intervals\":[[0,100],[0,100]]}" },
    { label: "Touching endpoints", input: "{\"intervals\":[[0,5],[5,9]]}" },
    { label: "Long run: twelve intervals", input: "{\"intervals\":[[9,91],[8,42],[2,39],[74,82],[34,79],[20,96],[52,81],[82,91],[62,64],[51,79],[4,10],[36,72]]}" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
    const { interval } = intervalView({
      title: 'Intervals on a number line',
      intervals: run.input.intervals.map(([start, end], k) => ({
        start, end, label: `#${k}`,
        role: step.i < 0 ? 'pending' : k === step.i || k === step.j ? (step.hit ? 'kept' : 'rejected') : 'pending',
      })),
      note: step.i < 0 ? 'Every pair is checked once.' : `Comparing #${step.i} and #${step.j}: ${step.hit ? 'they share a point.' : 'they do not meet.'}`,
    })
    return <>
      {interval && <IntervalView {...interval} />}
      <table aria-label="Intervals">
        <tbody>{run.input.intervals.map(([s, e], i) => <tr key={i} data-active={i === step.i || i === step.j ? 'true' : undefined}>
          <td>{i}</td><td>{`[${s}, ${e}]`}</td>
        </tr>)}</tbody>
      </table>
      <output aria-label="Count">{`Intersecting pairs so far: ${step.count}`}</output>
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

export default function IntersectingIntervalPairsI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Two closed intervals intersect exactly when the larger start is at most the smaller end.</p>
    <p>Touching at one endpoint counts, so the comparison uses at most.</p>
  </>} />
}
