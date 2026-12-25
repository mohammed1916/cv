import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the best count to zero.' },
    { id: 'target', label: 'Target', description: 'Every operation must score this total.' },
    { id: 'front', label: 'Front', description: 'Remove the two numbers at the front.' },
    { id: 'back', label: 'Back', description: 'Remove the two numbers at the back.' },
    { id: 'ends', label: 'Ends', description: 'Remove one number from each end.' },
    { id: 'memo', label: 'Memo', description: 'This interval was already solved.' },
    { id: 'best', label: 'Best', description: 'Keep the largest count across targets.' },
    { id: 'done', label: 'Result', description: 'The maximum number of operations.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of 2 to 10 integers from 1 to 20',
  url: 'https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-ii/',
  complexity: 'O(n^2) states for each of three target scores, each with three moves. The trace caps n at 10.',
  question: "Find the largest number of operations that remove pairs with the same score target from the ends of an array.",
  approaches: [
    { name: "Memoized interval recursion per target", intuition: "Try each possible target sum and memoize the best count for each remaining interval.", time: "O(n^2\u00b7c)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Example 1', input: '[5,1,4,2,5,3]' },
    { label: 'Example 2', input: '[2,2,2,2]' },
    { label: 'Two values', input: '[3,1]' },
    { label: 'Equal values', input: '[4,4,4,4]' },
    { label: 'Extreme values 1 and 20', input: '[20,1,20,1,20,1,20,1,20,1]' },
    { label: 'Long run: 10 items', input: '[10,3,8,1,6,3,12,17,2,19]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.length} valueAt={i => run.input[i]} active={step.l ?? -1}
      roleAt={i => (step.l === null || step.r === null ? '' : i === step.l ? 'l' : i === step.r ? 'r' : i > step.l && i < step.r ? 'window' : '')} />
    <output aria-label="Interval and target">{`interval ${step.l ?? '-'} to ${step.r ?? '-'}, target ${step.target ?? '-'}, best ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SameScoreII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The first removal fixes the score for every later removal. Each remaining part is a contiguous interval, so storing the answer for each interval avoids repeated work.</p>
    <p>Three possible removals exist at each step: the two front values, the two back values, or one value from each end.</p>
  </>} />
}
