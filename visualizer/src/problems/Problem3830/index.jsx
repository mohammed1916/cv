import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Baseline', description: 'Measure the longest alternating run with nothing removed.' },
    { id: 'remove', label: 'Try a removal', description: 'Delete one element and measure the longest alternating run.' },
    { id: 'done', label: 'Complete', description: 'Report the best run over all choices.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array (JSON object with nums)',
  url: 'https://leetcode.com/problems/longest-alternating-subarray-after-removing-at-most-one-element/',
  complexity: 'O(n^2) time for this teaching version (one scan per removal). The visualization caps input at 30 values.',
  question: "Find the longest alternating subarray after removing at most one element.",
  approaches: [
    { name: "Try each removal", intuition: "Scan the array once for each single deletion and track the longest alternating run.", time: "O(n^2)", space: "O(n)" },
    { name: "Prefix and suffix runs", intuition: "Track alternating runs from both sides and join them across one removed element.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[2,1,3,2]}' },
    { label: 'Example 2', input: '{"nums":[3,2,1,2,3,2,1]}' },
    { label: 'Equal pair', input: '{"nums":[100000,100000]}' },
    { label: 'Two values', input: '{"nums":[1,1]}' },
    { label: 'Equal values', input: '{"nums":[4,4,4,4]}' },
    { label: 'Largest value between equal pair', input: '{"nums":[100000,1,100000,1,100000]}' },
    { label: 'Long run: 30 values', input: '{"nums":[3,6,2,3,4,5,1,5,1,2,3,1,4,3,2,4,2,4,2,1,4,6,4,1,5,5,1,3,2,1]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Array" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index}
      roleAt={i => (i === step.index && step.phase === 'remove' ? 'removed' : '')} />
    <output aria-label="Best run">{`Removed index: ${step.index < 0 ? 'none' : step.index}, run: ${step.run}, best: ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LongestAlternatingAfterRemoval() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Only one deletion is allowed, so the search tries nothing removed and each single index. For each choice, the run is measured on the array that remains.</p>
  </>} />
}
