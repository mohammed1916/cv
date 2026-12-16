import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/longest-common-prefix.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LongestCommonPrefixScene from './LongestCommonPrefixScene';
import LearningScenes from './LearningScenes';
import { getLearningSteps } from './learningSteps';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '14',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with a strs array',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ strs: example.strs }),
  })),
  complexity: 'Time is O(S) for S total characters in the input, because each character is compared at most once. Space is O(1) beyond the returned prefix.',
  question: 'Given a list of lowercase words, return the longest prefix that every word starts with, or an empty string when none exists.',
  approaches: [
    { name: 'Horizontal scanning', intuition: 'Walk down the first word one column at a time. Stop at the first column where some word is too short or holds a different letter.', time: 'O(S)', space: 'O(1)' },
  ],
};

function LongestCommonPrefixVisualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ run, step }) => <LongestCommonPrefixScene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The prefix can never be longer than the first string, so the scan walks down it and stops at the first column that fails.</p>
  </>} />;
}

export default withProblemStory(LongestCommonPrefixVisualizer, storyGuide);
