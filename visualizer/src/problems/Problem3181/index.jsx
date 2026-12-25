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
  inputLabel: 'Reward values as JSON array (1 to 50, up to 10 values)',
  url: 'https://leetcode.com/problems/maximum-total-reward-using-operations-ii/',
  complexity: 'O(n * S) time, where S is the sum of the rewards. The visualization caps the input at 10 values.',
  question: "Find the maximum total reward from taking rewards in increasing order, for larger inputs.",
  approaches: [
    { name: "Knapsack over reachable sums", intuition: "Each reward can be taken once and only when the running total is below it, so the reachable sums are extended once per reward.", time: "O(n * S)", space: "O(S)" },
  ],
  examples: [
    { label: 'Four rewards, two pairs', input: '[7,7,3,30]' },
    { label: 'Six rewards, mixed', input: '[50,12,9,1,40,2]' },
    { label: "Single reward", input: "[50]" },
    { label: "Ten equal rewards", input: "[1, 1, 1, 1, 1, 1, 1, 1, 1, 1]" },
    { label: "Long run: 10 rewards", input: "[50, 1, 49, 2, 48, 3, 47, 4, 46, 5]" },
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

export default function MaxTotalRewardII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A reward can be taken only when the running total is below it, so rewards are taken in increasing order.</p>
    <p>Each reward is taken at most once, so the reachable totals behave like a 0/1 knapsack over sums.</p>
  </>} />
}
