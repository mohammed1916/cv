import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Only total 0 is reachable.' },
    { id: 'value', label: 'Reward', description: 'Extend the totals below this reward by taking it.' },
    { id: 'done', label: 'Complete', description: 'Report the largest reachable total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Reward values as JSON array (1 to 12, up to 8 values)',
  url: 'https://leetcode.com/problems/maximum-total-reward-using-operations-i/',
  complexity: 'O(n * S) time for total S, which is at most 2 times the largest value in the official problem. The visualization caps the input at 8 values.',
  question: "Find the maximum total reward from taking rewards in increasing order, where each reward can be taken once and only when the running total is below it.",
  approaches: [
    { name: "Knapsack over reachable sums", intuition: "The reachable totals behave like a 0 or 1 knapsack over sums, so each reward extends the reachable set once.", time: "O(n * S)", space: "O(S)" },
  ],
  examples: [
    { label: 'Four rewards, two values', input: '[3,9,3,9]' },
    { label: 'Five rewards, mixed', input: '[11,2,8,5,1]' },
    { label: "Single reward", input: "[5]" },
    { label: "Largest rewards, all equal", input: "[12, 12, 12, 12, 12, 12, 12, 12]" },
    { label: "Long run: 8 rewards", input: "[12, 1, 11, 2, 10, 3, 9, 4]" },
  ],
}

const renderVisualStep = ({ step }) => {
    const size = Math.max(1, Math.max(...step.reach) + 1)
    const row = Array.from({ length: size }, (_, t) => step.reach.includes(t))
    return <>
      <IndexedSequence label="Reachable totals" length={size} active={step.total}
        valueAt={t => (row[t] ? 'yes' : 'no')} roleAt={t => (step.added.includes(t) ? 'new' : '')} />
      <output aria-label="Largest total">{`Largest reachable total: ${Math.max(...step.reach)}`}</output>
      <p>{step.message}</p>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaxTotalRewardI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A reward can be taken only when the running total is below it, so rewards are taken in increasing order.</p>
    <p>Each reward is taken at most once, so the reachable totals behave like a 0/1 knapsack over sums.</p>
  </>} />
}
