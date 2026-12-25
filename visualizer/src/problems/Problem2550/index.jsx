import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Choices', description: 'Count the 2^n direction choices.' },
    { id: 'uniform', label: 'Uniform', description: 'Check the all-clockwise choice for collisions.' },
    { id: 'mixed', label: 'Mixed', description: 'Check a mixed choice, which always has a collision.' },
    { id: 'done', label: 'Complete', description: 'Subtract the two collision-free choices.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, the number of monkeys and vertices (JSON)',
  url: 'https://leetcode.com/problems/count-collisions-of-monkeys-on-a-polygon/',
  complexity: 'O(1) time with fast exponentiation. The visualization caps n at 12 and shows one choice of each kind.',
  question: "Count the ways monkeys can collide on a polygon where each one moves clockwise or counterclockwise.",
  approaches: [
    { name: "Fast exponentiation", intuition: "The count is 2 to the power n minus a small correction, computed by repeated squaring.", time: "O(log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Triangle', input: '{"n":3}' },
    { label: 'Square', input: '{"n":4}' },
    { label: 'Largest allowed: 12 sides', input: '{"n":12}' },
    { label: 'Long run: 9 sides', input: '{"n":9}' },
    { label: 'Six sides', input: '{"n":6}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Monkeys landing on each vertex" length={run.n} valueAt={i => step.counts[i]}
      active={-1} roleAt={i => (step.counts[i] > 1 ? 'collision' : '')} />
    <output aria-label="Choices">{`Total choices 2^${run.n} = ${2 ** run.n}; collision choices = total - 2`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MonkeyCollisions() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>If no two monkeys share a vertex, each vertex receives exactly one monkey, which forces all monkeys to face the same way.</p>
    <p>So only the all-clockwise and all-anticlockwise choices avoid collisions, and the answer is 2^n - 2.</p>
  </>} />
}
