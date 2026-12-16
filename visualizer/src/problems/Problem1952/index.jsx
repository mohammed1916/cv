import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1952',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Integer n from 1 to 100',
  url: 'https://leetcode.com/problems/three-divisors/',
  complexity: 'O(n) trial division for the visualization. A square-root bound works for larger n.',
  question: "Decide whether an integer has exactly three positive divisors.",
  approaches: [
    { name: "Square of a prime", intuition: "Count divisors up to the square root; exactly three divisors happens only for the square of a prime.", time: "O(sqrt n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Square of a prime (9)', input: '9' },
    { label: 'Not three divisors (12)', input: '12' },
    { label: 'One', input: '1' },
    { label: 'Square of a composite (64)', input: '64' },
    { label: 'Largest allowed: 100', input: '100' },
  ],
}

export default function Problem1952Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <>
      <IndexedSequence label={`Candidates 1 to ${run.input.n}`} length={run.input.n} valueAt={i => i + 1}
        active={step.d > 0 ? step.d - 1 : -1}
        roleAt={i => (step.found.includes(i + 1) ? 'written' : '')} />
      <output aria-label="Divisors found">Divisors so far: {step.found.join(', ') || 'none'}</output>
    </>}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
