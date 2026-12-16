import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/regular-expression-matching.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RegexMatchScene from './RegexMatchScene';
import LearningScenes, { getLearningSteps } from './LearningScenes';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '10',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with text and pattern',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ text: example.s, pattern: example.p }),
  })),
  complexity: 'Time is O(m × n) for text length m and pattern length n. Space is O(m × n) for the table; each cell depends only on the row above or the two columns left.',
  question: 'Decide whether a pattern that uses "." (any one character) and "*" (zero or more of the preceding token) matches the whole text.',
  approaches: [
    { name: 'Bottom-up table over prefixes', intuition: 'Fill dp[i][j] for every text prefix and pattern prefix. A starred token either drops out entirely or absorbs one more matching character.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
};

function RegularExpressionMatchingVisualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <RegexMatchScene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each cell reuses earlier answers, so the table is filled once from top to bottom.</p>
  </>} />;
}

export default withProblemStory(RegularExpressionMatchingVisualizer, storyGuide);
