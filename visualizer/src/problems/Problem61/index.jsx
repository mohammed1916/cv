import OverviewVisual from './OverviewVisual';
import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/rotate-list.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RotateListScene from './RotateListScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '61',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with list and k',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ list: example.list, k: example.k }) })),
  complexity: 'Time is O(n) for one pass to find the tail and one walk to the new tail. Space is O(1) because only pointers move.',
  question: 'Given a singly linked list and a non-negative k, move the last k nodes to the front, keeping their order. Use the length to avoid repeating full rotations.',
  approaches: [
    { name: 'Ring and cut', intuition: 'Close the list into a ring, count the length, then cut the ring after the node that ends the rotated front part.', time: 'O(n)', space: 'O(1)' },
  ],
}

function RotateListVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <RotateListScene run={run} step={step} />} />
}

export default withProblemStory(RotateListVisualizer, storyGuide);
