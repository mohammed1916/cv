import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Empty pair', description: 'Both sequences are empty.' },
    { id: 'element', label: 'Next number', description: 'Each number joins the first sequence, the second, or neither.' },
    { id: 'done', label: 'Complete', description: 'Report the pairs with equal non-empty gcds.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of integers from 1 to 40 (JSON)',
  url: 'https://leetcode.com/problems/find-the-number-of-subsequences-with-equal-gcd/',
  complexity: 'O(n * G^2) time where G is the largest gcd state (at most 40 here), and O(G^2) space. The visualization caps input at 8 numbers.',
  question: "Count the non-empty subsequences whose elements have the same greatest common divisor for two groups.",
  approaches: [
    { name: "Dynamic programming over gcd pairs", intuition: "Track the number of ways to reach each pair of gcd values as elements are processed.", time: "O(n * G^2)", space: "O(G^2)" },
  ],
  examples: [
    { label: 'Three distinct values', input: '[11,26,4]' },
    { label: 'Alternating extremes', input: '[40,1,40,1,7]' },
    { label: 'Single value', input: '[7]' },
    { label: 'Equal values', input: '[5,5]' },
    { label: 'Largest values, longest list', input: '[40,1,40,1,40,1,40,1]' },
    { label: 'Long run: 8 values', input: '[3,20,5,22,37,14,20,19]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Numbers in order" length={run.input.length} valueAt={index => run.input[index]} active={step.index} />
    <output aria-label="Step">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function EqualGcdSubsequences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Two disjoint subsequences can be built together by giving each number to one side, to the other side, or to neither.</p>
    <p>The state keeps the gcd of each side, and only pairs whose two gcds finish equal are counted.</p>
  </>} />
}
