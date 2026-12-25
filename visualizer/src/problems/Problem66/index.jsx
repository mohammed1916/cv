import OverviewVisual from './OverviewVisual';
import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/plus-one.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PlusOneScene from './PlusOneScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '66',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Digits as a JSON array, e.g. [4,8,2,9]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.digits) })),
  complexity: 'Time is O(n) in the worst case, when every digit is 9 and the carry reaches the front. Space is O(n) for the copied result.',
  question: 'A non-negative integer is stored one decimal digit per array entry, most significant first. Add one to it and return the digits of the result.',
  approaches: [
    { name: 'Carry from the right', intuition: 'Scan from the last digit. The first digit below 9 takes the +1 and stops; trailing 9s become 0 and pass the carry left. Prepend 1 only if every digit was 9.', time: 'O(n)', space: 'O(n)' },
  ],
}

function PlusOneVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <PlusOneScene run={run} step={step} />} />
}

export default withProblemStory(PlusOneVisualizer, storyGuide);
