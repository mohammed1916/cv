import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1984',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Scores and k (JSON)',
  url: 'https://leetcode.com/problems/minimum-difference-between-highest-and-lowest-of-k-scores/',
  complexity: 'O(n log n) time for the sort and O(n) for the window; O(n) extra space for the sorted copy.',
  question: "Pick k scores from a list so that the gap between the highest and lowest chosen score is as small as possible.",
  approaches: [
    { name: "Sort and sliding window", intuition: "Sort the scores and slide a window of size k, keeping the smallest spread.", time: "O(n log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'One score', input: '{"nums":[50],"k":1}' },
    { label: 'Four of six', input: '{"nums":[15,3,27,9,12,30],"k":4}' },
    { label: 'Tight cluster', input: '{"nums":[1,2,3,4,10],"k":3}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => {
      const { sorted, k, left, right, spread, best, bestWindow } = step.snapshot
      return <>
        <IndexedSequence label="Sorted scores" length={sorted.length} valueAt={i => sorted[i]} active={right}
          roleAt={i => (i === left ? 'l' : i === right ? 'r' : i > left && i < right ? 'in window' : '')} />
        <p>Window of <strong>{k}</strong> scores from <strong>l = {left}</strong> to <strong>r = {right}</strong>. Spread: <strong>{spread ?? '-'}</strong>.</p>
        <p>Best window so far: positions {bestWindow[0]} to {bestWindow[1]}, spread <strong>{best === Infinity ? '-' : best}</strong>.</p>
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

export default function MinimumDifferenceOfKScores() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <p>After sorting, any k scores with the smallest spread are adjacent, so only windows of k neighbours need checking.</p>} />
}
