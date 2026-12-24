import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Setup', description: 'Check that some signing of 1 to n can reach the target.' },
    { id: 'try', label: 'Try', description: 'Test the next candidate for this position.' },
    { id: 'keep', label: 'Keep', description: 'The smallest working candidate is fixed here.' },
    { id: 'empty', label: 'Empty', description: 'No signed permutation reaches the target.' },
    { id: 'done', label: 'Result', description: 'Report the fixed array.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (1 to 10) and target (-55 to 55)',
  url: 'https://leetcode.com/problems/lexicographically-smallest-negated-permutation-that-sums-to-target/',
  complexity: 'Exponential in this visualization because each feasibility check enumerates subset sums; the caps keep it small.',
  question: "Build the lexicographically smallest signed permutation of the values that sums to a target.",
  approaches: [
    { name: "Greedy with feasibility check", intuition: "Fix positions left to right, trying the smallest signed value and keeping it only when the rest can still reach the target.", time: "Exponential in the subset-sum check", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"n":4,"target":2}' },
    { label: 'Impossible', input: '{"n":2,"target":2}' },
    { label: "Single step", input: "{\"n\":1,\"target\":1}" },
    { label: "Largest n and target", input: "{\"n\":10,\"target\":55}" },
    { label: "Negative target", input: "{\"n\":3,\"target\":-6}" },
    { label: "Long run: n = 10", input: "{\"n\":10,\"target\":21}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="answer so far" length={run.input.n} valueAt={i => (step.chosen[i] === undefined ? '·' : step.chosen[i])}
      active={step.at} roleAt={i => (i === step.at ? 'window' : '')} />
    <output aria-label="Remaining target">{`remaining target ${step.need}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LexicographicallySmallestNegatedPermutation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Negating a set N of values gives a total of (sum of 1 to n) minus twice the sum of N. So the target is reachable exactly when some subset of the still-unused values has the right sum.</p>
    <p>Filling positions left to right with the smallest feasible value gives the lexicographically smallest array.</p>
  </>} />
}
