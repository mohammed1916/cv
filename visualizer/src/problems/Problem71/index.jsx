import OverviewVisual from './OverviewVisual';
import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/simplify-path.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SimplifyPathScene from './SimplifyPathScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '71',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Absolute Unix-style path',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.path })),
  complexity: 'Time is O(n) in the length of the path: each piece is pushed or popped at most once. Space is O(n) for the stack of pieces.',
  question: 'Given an absolute Unix-style path, return its canonical form: one slash between names, no "." pieces, and ".." removes the directory above.',
  approaches: [
    { name: 'Stack of directory names', intuition: 'Split on slashes, ignore empty and "." pieces, pop on "..", and push every other name. Join the stack at the end.', time: 'O(n)', space: 'O(n)' },
  ],
}

function SimplifyPathVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <SimplifyPathScene run={run} step={step} />} />
}

export default withProblemStory(SimplifyPathVisualizer, storyGuide);
