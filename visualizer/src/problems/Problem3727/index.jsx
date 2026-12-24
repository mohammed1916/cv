import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Square and sort the values.' },
    { id: 'plus', label: 'Plus', description: 'The largest squares take the plus positions.' },
    { id: 'minus', label: 'Minus', description: 'The rest take the minus positions.' },
    { id: 'done', label: 'Complete', description: 'Report the score.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums, for example {"nums":[1,2,3]}',
  url: 'https://leetcode.com/problems/maximum-alternating-sum-of-squares/',
  complexity: 'O(n log n) time. The visualization caps the array at 8 values.',
  question: "Find the maximum alternating sum of squares of the array's values.",
  approaches: [
    { name: "Sort and alternate", intuition: "Sort the squares and alternate adding and subtracting them from the outside in.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,2,3]}' },
    { label: 'Example 2', input: '{"nums":[1,-1,2,-2,3,-3]}' },
    { label: 'Single value', input: '{"nums":[5]}' },
    { label: 'Equal absolute values', input: '{"nums":[3,-3]}' },
    { label: 'Extreme values', input: '{"nums":[40000,-40000,0]}' },
    { label: 'Long run: 8 values', input: '{"nums":[-14930,-37548,-20640,15816,-39041,8773,37,-28919]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Sorted squares" length={run.input.nums.length} valueAt={index => run.input.nums.map(x => x * x).sort((a, b) => b - a)[index]} active={step.index} roleAt={index => (index < step.plus ? 'plus' : 'minus')} />
    <output aria-label="Score">{`Plus positions: ${step.plus}. Score so far: ${step.score}`}</output>
  </>

const renderReasoning = () => <>
    <p>The plus positions are the even indices, and there are ceil(n / 2) of them. Each square contributes with its sign, so the score is the sum of plus squares minus the sum of minus squares.</p>
    <p>Giving the largest squares to the plus positions maximizes that difference.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function AlternatingSumSquares() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
