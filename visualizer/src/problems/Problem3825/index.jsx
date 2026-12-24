import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no subsequence.' },
    { id: 'end', label: 'Ending index', description: 'Extend every increasing subsequence that ends here.' },
    { id: 'done', label: 'Complete', description: 'Report the longest valid subsequence.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers (JSON object with nums)',
  url: 'https://leetcode.com/problems/longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/',
  complexity: 'O(n^2 * bits) time, since each index keeps at most one length per AND value. The visualization caps n at 10.',
  question: "Find the longest strictly increasing subsequence whose elements have a nonzero bitwise AND.",
  approaches: [
    { name: "Length per AND value", intuition: "For each ending index, keep the longest increasing run for every AND value it can produce.", time: "O(n^2 * bits)", space: "O(n * bits)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[5,4,7]}' },
    { label: 'Example 2', input: '{"nums":[2,3,6]}' },
    { label: 'Zero', input: '{"nums":[0,1]}' },
    { label: 'One value', input: '{"nums":[0]}' },
    { label: 'Equal values', input: '{"nums":[9,9]}' },
    { label: 'Largest values', input: '{"nums":[63,63,63,63,63,63,63,63,63,63]}' },
    { label: 'Long run: 10 values', input: '{"nums":[31,7,34,63,23,8,50,59,0,42]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { nums } = run.input
    return <IndexedSequence label="Numbers" length={nums.length} valueAt={i => nums[i]} active={step.index}
      roleAt={i => (step.index >= 0 && i < step.index ? 'before' : '')} />
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LongestIncreasingWithNonZeroAnd() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each index keeps, for every AND value, the longest strictly increasing subsequence ending there. Only the AND value matters for future extensions.</p>
  </>} />
}
