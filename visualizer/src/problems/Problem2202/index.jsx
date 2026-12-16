import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import PileView from './PileView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { getLearningSteps } from './learningSteps'
import storyguide from './storyGuide.json'
import LearningScenes from './LearningScenes'

const definition = {
  number: '2202',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with nums and k, e.g. {"nums":[1,7,2],"k":3}',
  url: 'https://leetcode.com/problems/maximize-the-topmost-element-after-k-moves/',
  complexity: 'O(min(n, k)) time and O(1) extra space. The page caps the pile at 10 values and k at 12.',
  question: "Maximise the top element of a pile after exactly k moves that remove or restore the top element.",
  approaches: [
    { name: "Case analysis on k", intuition: "Check whether the pile can be emptied and refilled, and compare the best element that can be exposed with the element left after k moves.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Zero moves keeps the top', input: '{"nums":[7,3,5],"k":0}' },
    { label: 'One value, odd moves', input: '{"nums":[4],"k":1}' },
    { label: 'One value, even moves', input: '{"nums":[4],"k":2}' },
    { label: 'One move exposes index 1', input: '{"nums":[3,8,6,2],"k":1}' },
    { label: 'More moves than values', input: '{"nums":[6,1,9],"k":5}' },
    { label: 'Zero on top, index k', input: '{"nums":[0,5,0,2],"k":3}' },
  ],
}

export default function Problem2202Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <PileView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
