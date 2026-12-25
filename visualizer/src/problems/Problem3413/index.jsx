import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'collect', label: 'Edges', description: 'Gather the window starts that line up with a bag edge.' },
    { id: 'candidate', label: 'Window', description: 'Count the coins inside one candidate window.' },
    { id: 'done', label: 'Complete', description: 'Report the best window.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with bags [start, end, coins] and k (JSON)',
  url: 'https://leetcode.com/problems/maximum-coins-from-k-consecutive-bags/',
  complexity: 'O(b^2) time for b bags, because each candidate window scans every bag. The visualization caps the input size.',
  question: "Given bags at positions with coin counts, choose k consecutive positions that collect the most coins.",
  approaches: [
    { name: "Window from each bag", intuition: "Start a candidate window at each bag's left end and sum the coins it covers.", time: "O(b^2)", space: "O(1)" },
    { name: "Sliding window", intuition: "Slide a window over sorted positions and add or drop bags as it moves.", time: "O(b log b)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"bags":[[8,10,1],[1,3,2],[5,6,4]],"k":4}' },
    { label: 'Example 2', input: '{"bags":[[1,10,3]],"k":2}' },
    { label: 'One bag at start', input: '{"bags":[[1,1,1]],"k":1}' },
    { label: 'Equal coins tie', input: '{"bags":[[1,2,5],[3,4,5],[5,6,5]],"k":2}' },
    { label: 'Whole range: one bag', input: '{"bags":[[1,60,20]],"k":60}' },
    { label: 'Long run: 8 bags', input: '{"bags":[[4,6,5],[7,10,14],[12,14,17],[16,19,15],[22,25,10],[29,29,5],[31,33,20],[35,38,6]],"k":20}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const active = step.start === null ? -1 : run.starts.indexOf(step.start)
    return <>
      <table aria-label="Bags">
        <thead><tr><th>Start</th><th>End</th><th>Coins each</th></tr></thead>
        <tbody>{run.input.bags.map(([l, r, c]) => <tr key={`${l}-${r}`}><td>{l}</td><td>{r}</td><td>{c}</td></tr>)}</tbody>
      </table>
      <IndexedSequence label="Candidate window starts" length={run.starts.length} valueAt={i => run.starts[i]} active={active} />
      <output aria-label="Window">{step.start === null ? 'Collecting candidate starts' : `Window ${step.start} to ${step.end}: ${step.coins} coins, best ${step.best}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumCoinsFromKConsecutiveBags() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Coins in a window change only when a window edge crosses a bag edge, so the best start is one of those edge positions.</p>
    <p>For each candidate, every bag contributes its overlap with the window times its coin value.</p>
  </>} />
}
