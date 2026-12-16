import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-first-last-position.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FindFirstLastPositionScene from './FindFirstLastPositionScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '34',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with sorted "nums" and a "target" integer',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, target: example.target }) })),
  complexity: 'Time is O(log n) for each of the two binary searches. Space is O(1) beyond the output pair.',
  question: 'Given a sorted list and a target, return the first and last index where the target occurs, or [-1, -1] when it is absent.',
  approaches: [
    { name: 'Two binary searches', intuition: 'Search for the leftmost value at least the target, then for the leftmost value above the target and step back one place.', time: 'O(log n)', space: 'O(1)' },
  ],
}

function FindFirstLastPositionVisualizer() {
  return <GuidedProblemWorkspace storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <FindFirstLastPositionScene run={run} step={step} />} />
}

export default withProblemStory(FindFirstLastPositionVisualizer, storyGuide);
