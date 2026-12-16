import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1964',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of obstacle heights (e.g. [5,2,6,3,7])',
  url: 'https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/',
  complexity: 'O(n log n) time: one binary search per obstacle over the tails list.',
  question: "For each position, find the longest chain of non-decreasing obstacle heights ending there.",
  approaches: [
    { name: "Patience sorting tails", intuition: "Keep the smallest tail of each length and replace the first tail taller than the current obstacle with binary search.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Dip and rise', input: '[5,2,6,3,7]' },
    { label: 'Mixed', input: '[5,1,5,5,1]' },
    { label: 'Single obstacle', input: '[1]' },
    { label: 'Equal heights', input: '[3,3,3]' },
    { label: 'Long run: fourteen heights', input: '[694,491,116,921,290,919,496,669,686,811,452,161,274,975]' },
  ],
}

export default function Problem1964Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <>
      <IndexedSequence label="Obstacles" length={run.input.obstacles.length} valueAt={i => run.input.obstacles[i]} active={step.i} roleAt={i => (i === step.i ? 'l' : '')} />
      <IndexedSequence label="Tails (smallest last height for each course length)" length={Math.max(1, step.tails.length)} valueAt={i => step.tails[i] ?? '·'} active={step.pos ?? -1} roleAt={i => (i === step.pos ? 'window' : '')} />
      <IndexedSequence label="Longest course ending here" length={step.ans.length || 1} valueAt={i => step.ans[i] ?? '·'} active={step.i} roleAt={i => (i === step.i ? 'written' : '')} />
    </>}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
