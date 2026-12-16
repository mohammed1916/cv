import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2154',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with nums and original',
  url: 'https://leetcode.com/problems/keep-multiplying-found-values-by-two/',
  complexity: 'O(n + log v) time for n numbers and the number of doublings; O(n) space for the set.',
  question: "Start from a value, double it while it appears in the list, and return the final value.",
  approaches: [
    { name: "Hash set", intuition: "Store the values in a set and keep doubling while the current value is present.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Chain of three', input: '{"nums":[3,1,6,4,12],"original":3}' },
    { label: 'Stops at once', input: '{"nums":[5,2],"original":4}' },
    { label: 'Single value found', input: '{"nums":[5],"original":5}' },
    { label: 'Duplicates in the list', input: '{"nums":[2,2,4],"original":2}' },
    { label: 'Original not in the list', input: '{"nums":[3,6],"original":5}' },
    { label: 'Largest chain', input: '{"nums":[1000,500,250,125],"original":125}' },
    { label: 'Long run: 30 values', input: '{"nums":[842,454,187,658,233,378,140,659,433,5,188,994,272,834,327,89,464,998,995,532,422,916,234,297,645,626,473,346,523,714],"original":380}' },
  ],
}

export default function Problem2154Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => (
        <>
          <IndexedSequence label={`Values in nums (current ${step.current})`} length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={-1} roleAt={i => (step.trail.includes(run.input.nums[i]) ? 'found' : '')} />
          <p>Trail: {step.trail.join(' → ') || 'none yet'} → {step.current}</p>
        </>
      )}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
