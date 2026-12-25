import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'base', label: 'Keep all', description: 'Score the array with nothing removed.' },
    { id: 'remove', label: 'Remove one', description: 'Score the array after removing one element.' },
    { id: 'done', label: 'Complete', description: 'Report the best score.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (JSON list of positive integers)',
  url: 'https://leetcode.com/problems/find-the-maximum-factor-score-of-array/',
  complexity: 'O(n^2 log M) time for n values up to M, since each removal rescans the list. The visualization caps input at 8 values.',
  question: "Find the maximum factor score of an array, where removing one value changes the score.",
  approaches: [
    { name: "Rescan after each removal", intuition: "For each value, remove it and rescan the rest to compute the factor score.", time: "O(n^2 log M)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[2,4,8,16]}' },
    { label: 'Example 2', input: '{"nums":[1,2,3,4,5]}' },
    { label: 'Single', input: '{"nums":[3]}' },
    { label: 'Single value', input: '{"nums":[1]}' },
    { label: 'Equal values', input: '{"nums":[6,6]}' },
    { label: 'Largest values, longest list', input: '{"nums":[30,1,30,1,30,1,30,1]}' },
    { label: 'Long run: 8 values', input: '{"nums":[1,21,7,22,21,11,28,26]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index}
      roleAt={i => (i === step.index ? 'removed' : '')} />
    <output aria-label="Score">{`${step.message} Score of this array: ${step.score}.`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumFactorScore() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A factor score is the gcd of the values times their lcm, so it is simple to compute for any list.</p>
    <p>Removing at most one element means checking the full array and each array with one element left out.</p>
  </>} />
}
