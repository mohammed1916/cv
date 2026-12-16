import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2239',
  phases: [
    { id: 'setup', label: 'Start', description: 'Start with the first value as the best.' },
    { id: 'scan', label: 'Compare', description: 'Compare each value by distance from zero, breaking ties upward.' },
    { id: 'done', label: 'Result', description: 'Return the best value.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [-6, 5, -2, 9]}',
  url: 'https://leetcode.com/problems/find-closest-number-to-zero/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "Return the integer closest to zero in an array, choosing the larger value on a tie.",
  approaches: [
    { name: "Linear scan with tie rule", intuition: "Track the best value, replacing it when a value is closer to zero or equally close and larger.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '{"nums":[-6,5,-2,9]}' },
    { label: 'Tie', input: '{"nums":[4,-4,7]}' },
    { label: 'Single negative', input: '{"nums":[-7]}' },
    { label: 'Equal absolute values', input: '{"nums":[-5,5,-5,5]}' },
    { label: 'Long run: twelve values', input: '{"nums":[13,-44,8,-19,100,-3,27,-61,5,-100,40,-8]}' },
  ],
}

export default function ClosestToZero() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <>
    <IndexedSequence label="values" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.at}
      roleAt={i => (run.input.nums[i] === step.best && i <= Math.max(step.at, 0) ? 'best' : '')} />
    <output aria-label="Best so far">{`best ${step.best}, distance ${Math.abs(step.best)}`}</output>
    <p role="status">{step.message}</p>
  </>} renderReasoning={() => <>
    <p>Distance from zero decides the winner. When two values share the same distance, the problem asks for the larger one, so the comparison breaks ties upward.</p>
  </>} />
}
