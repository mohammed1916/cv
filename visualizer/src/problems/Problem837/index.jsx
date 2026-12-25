import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Score 0', description: 'The window starts with chance 1 at score 0.' },
    { id: 'keep', label: 'Keep drawing', description: 'Scores below k feed the window.' },
    { id: 'win', label: 'Stop and win', description: 'Scores from k to n are final wins.' },
    { id: 'done', label: 'Complete', description: 'Return the total chance.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'n, k and maxPts (JSON object)',
  intuition: 'We do this step and repeat it for each score from 1 up to n, adding chances into a sliding window until the last score is reached.',
  url: 'https://leetcode.com/problems/new-21-game/',
  complexity: 'O(n) time and O(n) space for the table; the window itself is O(1).',
  question: "A player draws random points from 1 to maxPts until the total reaches at least k; find the probability that the final total is at most n.",
  approaches: [
    { name: "Sliding window of probabilities", intuition: "The probability of each total depends on the previous maxPts totals, so keep their running sum as a window.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Wide draws', input: '{"n":12,"k":7,"maxPts":8}' },
    { label: 'Early stop', input: '{"n":6,"k":3,"maxPts":5}' },
    { label: 'Target zero', input: '{"n":0,"k":0,"maxPts":1}' },
    { label: 'Every draw stays below n', input: '{"n":10,"k":1,"maxPts":1}' },
    { label: 'Largest values', input: '{"n":10000,"k":10000,"maxPts":10000}' },
    { label: 'Long run: n 9000, k 8000', input: '{"n":9000,"k":8000,"maxPts":9999}' },
  ],
}

export default function New21Game() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <IndexedSequence label={`Chance of each score (window from ${step.lo} to ${step.hi})`} length={(step.dp ?? [1]).length} active={step.x}
      valueAt={i => (step.dp ? step.dp[i].toFixed(3) : '–')}
      roleAt={i => (i === step.lo ? 'window start' : i === step.hi ? 'window end' : '')} />
    <output aria-label="Window">{`Window sum ${step.windowSum.toFixed(4)} · answer so far ${step.answer.toFixed(4)}`}</output>
    <p role="status">{step.message}</p>
  </>} renderReasoning={() => <>
    <p>Alice draws until her score reaches at least k. Each draw adds a value from 1 to maxPts with equal chance, so a score is the average of the previous maxPts scores that are still below k.</p>
    <p>A sliding window keeps that average in constant time, instead of summing the last maxPts chances each time.</p>
  </>} />
}
