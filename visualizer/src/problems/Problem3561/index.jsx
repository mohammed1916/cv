import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { edgeExamples } from './learningSteps'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty stack.' },
    { id: 'push', label: 'Push', description: 'Keep the letter because it does not cancel the top.' },
    { id: 'remove', label: 'Cancel', description: 'The letter and the top letter are consecutive, so both disappear.' },
    { id: 'done', label: 'Complete', description: 'Report what remains on the stack.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (JSON)',
  url: 'https://leetcode.com/problems/resulting-string-after-adjacent-removals/',
  complexity: 'O(n) time and O(n) space. The visualization caps s at 20 letters.',
  question: "Repeatedly remove adjacent consecutive letters from a string and report what remains.",
  approaches: [
    { name: "Stack cancellation", intuition: "Push letters onto a stack and pop when the top is a consecutive neighbour.", time: "O(n)", space: "O(n)" },
  ],
  // Authored inputs only; statement examples are not published on the site.
  examples: [
    ...edgeExamples.map(({ label, input }) => ({ label, input })),
    { label: 'Two pairs in a row', input: '{"s":"xyzw"}' },
  ],
}

export default function AdjacentRemovals() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps} renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Input letters" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.at ?? -1}
      roleAt={i => (i < (step.at ?? -1) ? 'read' : '')} />
    <output aria-label="Stack">{`Stack: ${step.stack.join('') || 'empty'}`}</output>
    <p role="status">{step.message}</p>
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Removing a consecutive pair can only create a new pair next to the gap, and the stack checks exactly that spot.</p>
  </>} />
}
