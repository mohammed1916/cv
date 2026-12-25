import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty total', description: 'No special subsequence is counted yet.' },
    { id: 'pair', label: 'Middle pair', description: 'Count matching outer pairs for this middle pair.' },
    { id: 'done', label: 'Complete', description: 'Report the total number of special subsequences.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of integers from 1 to 9, length 1 to 14 (JSON)',
  url: 'https://leetcode.com/problems/count-special-subsequences/',
  complexity: 'O(n^3) time with map lookups, and O(n) extra space per middle pair. The visualization caps input at 14 numbers.',
  question: "Count the special subsequences of length four, where the middle values have a required relation.",
  approaches: [
    { name: "Pairs of middle values with maps", intuition: "For each middle pair, count the ways to pick values on each side from hash maps keyed by reduced fractions.", time: "O(n^3)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six values with repeats', input: '[3,8,3,5,1,9]' },
    { label: 'Thirteen values', input: '[2,2,7,9,4,6,1,6,3,9,8,2,5]' },
    { label: 'Single value', input: '[9]' },
    { label: 'Equal values', input: '[5,5,5,5,5]' },
    { label: 'Largest length and limits', input: '[9,1,9,1,9,1,9,1,9,1,9,1,9,1]' },
    { label: 'Long run: 14 values', input: '[6,7,2,3,6,7,3,8,5,7,4,1,9,6]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.length} valueAt={index => run.input[index]} active={step.r ?? step.q ?? -1} roleAt={index => (index === step.q ? 'q' : index === step.r ? 'r' : '')} />
    <output aria-label="Step">{step.message}</output>
  </>


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SpecialSubsequences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The condition nums[p] * nums[r] = nums[q] * nums[s] is the same as nums[p] / nums[q] = nums[s] / nums[r].</p>
    <p>Each middle pair (q, r) only needs the counts of each reduced ratio on its left and on its right.</p>
  </>} />
}
