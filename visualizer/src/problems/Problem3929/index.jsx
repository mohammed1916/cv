import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem3929View from './Problem3929View'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import IndexedSequence from '../../components/shared/IndexedSequence'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3929,
  phases: [
    { id: 'start', label: 'Setup', description: 'Only zero parts over zero values is set.' },
    { id: 'cell', label: 'Fill cell', description: 'Find the cheapest last part for this table cell.' },
    { id: 'done', label: 'Result', description: 'Report the cheapest split into k parts.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (integers from 0 to 9) and k',
  url: 'https://leetcode.com/problems/minimum-partition-score-ii/',
  complexity: 'O(k * n^2) time and O(k * n) space for n values split into k parts, using prefix sums for each part. The visualization caps nums at 9 values.',
  question: "Split an array into k contiguous parts where a part with sum s costs s(s+1)/2, and find the cheapest total.",
  approaches: [
    { name: "Table of best costs over prefixes", intuition: "Fill a DP table over prefix end and part count, using prefix sums for each candidate part.", time: "O(k x n^2)", space: "O(k x n)" },
  ],
  examples: [
    { label: 'Two parts', input: '{"nums":[3,1,4,1,5],"k":2}' },
    { label: 'Equal values', input: '{"nums":[2,2,2,2],"k":3}' },
    { label: 'Single digit', input: '{"nums":[4],"k":1}' },
    { label: 'Equal digits split evenly', input: '{"nums":[1,1,1,1,1],"k":5}' },
    { label: 'Largest digits, k equals length', input: '{"nums":[9,9,9,9,9,9,9,9,9],"k":9}' },
    { label: 'Long run: 9 digits', input: '{"nums":[0,0,1,8,2,4,7,1,5],"k":4}' },
  ],
}

const renderTrace = ({ run, step }) => <><IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} roleAt={i => i === step.p ? 'p' : i === step.i - 1 ? 'i' : ''} /><Problem3929View run={run} step={step} /></>

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function Problem3929Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} template={template} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each cell chooses where its last part starts; the cost of a part depends only on its sum, so prefix sums make each choice a subtraction.</p>
  </>} />
}
