import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The empty prefix has residue 0.' },
    { id: 'prefix', label: 'Extend', description: 'Decide whether a block ends at this element.' },
    { id: 'done', label: 'Result', description: 'Report the remaining sum.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (1 to 20 positive integers) and k',
  url: 'https://leetcode.com/problems/minimum-sum-after-divisible-sum-deletions/description/',
  complexity: 'O(n + k) time and O(n + k) space: one pass over the prefix sums with a best value per residue.',
  question: "Delete blocks whose sums are divisible by a given value and return the minimum remaining sum.",
  approaches: [
    { name: "Best value per residue", intuition: "Scan prefix sums and keep the best value for each residue, combining with the current prefix.", time: "O(n + k)", space: "O(n + k)" },
  ],
  examples: [
    { label: 'Invented example', input: '{"nums":[2,5,4,3,6],"k":3}' },
    { label: 'Nothing divisible', input: '{"nums":[1,2,4],"k":5}' },
    { label: 'Single value', input: '{"nums":[9],"k":1}' },
    { label: 'Equal values', input: '{"nums":[5,5,5,5],"k":2}' },
    { label: 'Largest length and k', input: '{"nums":[100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1],"k":20}' },
    { label: 'Long run: 20 values', input: '{"nums":[41,18,82,31,9,52,60,3,71,3,27,90,27,79,5,85,81,60,40,46],"k":7}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]}
      active={step.index >= 0 ? step.index : -1}
      roleAt={i => step.removed && step.removed[i] ? 'deleted' : ''} />
    <output aria-label="Deletion state">{step.result !== undefined
      ? `remaining sum ${step.result}`
      : `residue ${step.residue ?? 0}, removed so far ${step.removedSum}`}</output>
  </>

const renderReasoning = () => <>
    <p>A deleted stretch sums to a multiple of k exactly when its two bounding prefix sums share a residue mod k.</p>
    <p>For each residue, the code keeps the best value of (removed total up to a start) minus that prefix sum, so every new element is handled in constant time.</p>
    <p>This teaching model is knowledge-derived and not verified against the official judge.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumSumAfterDivisibleSumDeletions() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
