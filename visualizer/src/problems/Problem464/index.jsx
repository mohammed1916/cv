import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/can-i-win.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem464Scene from './Problem464Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '464',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'maxChoosableInteger and desiredTotal, e.g. 8, 22',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.maxChoosableInteger}, ${example.desiredTotal}` })),
  complexity: 'Time is O(2^n x n) over the n numbers, because each used-number set is solved once and tries up to n numbers. Space is O(2^n) for the memo. The step-by-step trace covers up to 8 numbers; the Python solution has no such limit.',
  question: 'Two players take turns choosing an unused number from 1 to maxChoosableInteger. The running total grows; whoever reaches desiredTotal first wins. Return whether the first player can force a win.',
  intuition: 'We try each unused number and repeat, asking whether the opponent loses from the new set, until one number wins or every number has been ruled out.',
  approaches: [
    { name: 'Memoised search over used sets', intuition: 'The total is the sum of the used set, so the used set alone decides the position. A position wins if some number reaches the target or leaves the opponent in a losing position.', time: 'O(2^n x n)', space: 'O(2^n)' },
  ],
}

function Problem464Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem464Scene run={run} step={step} />} />
}

export default withProblemStory(Problem464Visualizer, storyGuide);
