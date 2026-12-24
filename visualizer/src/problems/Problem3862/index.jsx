import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3862,
  phases: [
    { id: 'start', label: 'Totals', description: 'Find the total and the capped right products.' },
    { id: 'check', label: 'Check index', description: 'Compare the left sum with the right product.' },
    { id: 'found', label: 'Balanced', description: 'The left sum equals the right product.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest balanced index.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array (JSON object with nums)',
  url: 'https://leetcode.com/problems/find-the-smallest-balanced-index/',
  complexity: 'O(n) time and O(n) space. The visualization caps input at 30 values.',
  question: "Find the smallest index where the sum of earlier values equals the product of later values.",
  approaches: [
    { name: "Running sum and capped products", intuition: "Compare the running left sum with the right product, capping products that can no longer match.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[2,1,2]}' },
    { label: 'Example 2', input: '{"nums":[2,8,2,2,5]}' },
    { label: 'No index', input: '{"nums":[1]}' },
    { label: 'Single large value', input: '{"nums":[1000]}' },
    { label: 'Equal values', input: '{"nums":[3,3,3,3]}' },
    { label: 'Extreme values 1 and 1000', input: '{"nums":[1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000]}' },
    { label: 'Long run: 30 values', input: '{"nums":[603,213,399,474,857,143,547,872,938,786,588,327,459,917,612,747,184,8,239,640,556,156,930,908,888,26,969,850,457,770]}' },
  ],
}

const renderTrace = ({ run, step }) => <>
    <IndexedSequence label="Array" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index}
      roleAt={i => (i < step.index ? 'left' : i > step.index && step.index >= 0 ? 'right' : '')} />
    <output aria-label="Sums">{`Left sum: ${step.left}, right product: ${step.right === null ? '-' : step.right}`}</output>
  </>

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

export default function SmallestBalancedIndex() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The left sum grows as the index moves right. Right products are capped just above the total, since a larger product can never equal a left sum.</p>
  </>} />
}
