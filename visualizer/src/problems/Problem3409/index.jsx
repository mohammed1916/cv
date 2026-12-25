import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Pairs', description: 'Every two positions start a subsequence of length two.' },
    { id: 'pair', label: 'Extend pair', description: 'Extend the pair by a third value whose difference is strictly smaller.' },
    { id: 'done', label: 'Complete', description: 'Report the longest valid subsequence.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (JSON array of integers)',
  url: 'https://leetcode.com/problems/longest-subsequence-with-decreasing-adjacent-difference/',
  complexity: 'O(n^3) time and O(n^2) space. The visualization caps nums at 7 values.',
  question: "Find the longest subsequence whose adjacent difference strictly decreases.",
  approaches: [
    { name: "Dynamic programming over last two values", intuition: "Track the longest subsequence ending in each pair of positions, extending the best valid earlier pair.", time: "O(n^3)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[16,6,3]}' },
    { label: 'Example 2', input: '{"nums":[5,1,4,2]}' },
    { label: 'Single value', input: '{"nums":[1]}' },
    { label: 'Equal values', input: '{"nums":[5,5,5]}' },
    { label: 'Largest values, alternating', input: '{"nums":[100,1,100,1,100,1,100]}' },
    { label: 'Long run: seven values', input: '{"nums":[39,88,18,42,68,33,15]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <DPTable title="Longest length by the pair of positions (rows: earlier, columns: later)" values={step.table}
      rowLabels={run.input.nums.map((v, i) => `${i}:${v}`)} columnLabels={run.input.nums.map((v, i) => `${i}:${v}`)}
      activeCell={step.cell ? { row: step.cell[0], column: step.cell[1] } : null} />
    <output aria-label="Result">{step.phase === 'done' ? `Answer: ${run.result}` : `Values ${run.input.nums.length}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LongestDecreasingDifference() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A subsequence works when its adjacent absolute differences shrink strictly from left to right.</p>
    <p>The table keeps the longest valid subsequence that ends with each pair of positions, so a new value only needs the pairs before it.</p>
  </>} />
}
