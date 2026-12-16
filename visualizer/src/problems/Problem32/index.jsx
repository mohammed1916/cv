import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/longest-valid-parentheses.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LongestValidParenthesesScene from './LongestValidParenthesesScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '32',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Bracket string (only ( and ))',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n) for n characters: each index is pushed and popped at most once. Space is O(n) for the index stack.',
  question: 'Given a string made only of "(" and ")", return the length of the longest substring that is a well-formed sequence of matched brackets.',
  approaches: [
    { name: 'Index stack', intuition: 'Push open-bracket indices. A closing bracket pops a match, and the gap to the new top is a valid span. An empty stack marks a new base.', time: 'O(n)', space: 'O(n)' },
    { name: 'Check every substring', intuition: 'Test each substring with a running balance. Simple and correct, but it repeats work.', time: 'O(n³)', space: 'O(1)' },
  ],
}

function LongestValidParenthesesVisualizer() {
  return <GuidedProblemWorkspace storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <LongestValidParenthesesScene run={run} step={step} />} />
}

export default withProblemStory(LongestValidParenthesesVisualizer, storyGuide);
