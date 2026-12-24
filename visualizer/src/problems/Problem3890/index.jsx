import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3890,
  phases: [
    { id: 'start', label: 'Start', description: 'No sums have been counted yet.' },
    { id: 'a', label: 'Pairs for a', description: 'Add every pair that starts with this a.' },
    { id: 'done', label: 'Complete', description: 'Keep the sums reached at least twice, in order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Limit (JSON object with n)',
  url: 'https://leetcode.com/problems/integers-with-multiple-sum-of-two-cubes/',
  complexity: 'About (cube root of n) squared pairs are enumerated. The visualization caps n at 5000.',
  question: "Find the integers that can be written as a sum of two cubes in at least two ways, up to a limit.",
  approaches: [
    { name: "Enumerate cube pairs", intuition: "Enumerate every pair of cubes up to the limit, count each sum, and keep sums reached at least twice.", time: "O(n^(2/3))", space: "O(n^(2/3))" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":4104}' },
    { label: 'Example 2', input: '{"n":578}' },
    { label: 'Smallest n', input: '{"n":1}' },
    { label: 'Cube boundary', input: '{"n":729}' },
    { label: 'Upper limit', input: '{"n":5000}' },
    { label: 'Long run: 4999', input: '{"n":4999}' },
  ],
}

const renderTrace = ({ step }) => <>
    <IndexedSequence label="Cube bases" length={Math.max(1, step.a ?? 1)} valueAt={i => i + 1} active={(step.a ?? 1) - 1} />
    <output aria-label="Result">{step.result ? `Results: [${step.result.join(', ')}]` : `Sums counted: ${step.sums}`}</output>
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

export default function MultipleCubeSums() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each cube base is at most the cube root of n, so only a few hundred pairs need to be listed. Sums that appear in two different pairs are the answers.</p>
  </>} />
}
