import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import GenerateParenthesesScene from './GenerateParenthesesScene';
import LearningScenes from './LearningScenes';
import { getLearningSteps } from './learningSteps';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '22',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Number of pairs n (1 to 8)',
  examples: [
    { label: 'Two pairs', input: '2' },
    { label: 'Four pairs, many branches', input: '4' },
    { label: 'Five pairs', input: '5' },
    { label: 'Largest allowed', input: '8' },
  ],
  complexity: 'Time is O(n × C(n)), where C(n) is the nth Catalan number: each answer has 2n characters and the search visits only prefixes that can still be completed. Extra space besides the output is O(n) for the recursion depth.',
  question: 'Given n pairs, produce every string of well-formed parentheses that uses exactly n opening and n closing brackets.',
  approaches: [
    { name: 'Backtracking with open and close counts', intuition: 'Append an opener while fewer than n are used, and a closer while it would not outnumber the openers. Only balanced prefixes are ever extended.', time: 'O(n × C(n))', space: 'O(n)' },
    { name: 'Generate all strings and filter', intuition: 'Enumerate every string of 2n brackets and keep the balanced ones. Correct, but it tries 2^(2n) strings instead of only the valid prefixes.', time: 'O(n × 4^n)', space: 'O(n)' },
  ],
};

function GenerateParenthesesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <GenerateParenthesesScene run={run} step={step} />} />;
}

export default withProblemStory(GenerateParenthesesVisualizer, storyGuide);
