import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/guess-number-higher-or-lower-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import GuessNumberIiScene from './Problem375Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '375',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (1 to 200)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n^3) for n up to 200 (interval lengths times start points times pivots). Space is O(n^2) for the table.',
  question: 'A number is picked from 1 to n. Each wrong guess costs the guessed value. Find the least amount of money that guarantees a win against any adversary.',
  approaches: [
    { name: 'Interval DP with minimax pivots', intuition: 'For interval [lo, hi], any guess x costs x plus the worse of the two remaining intervals. Take the best x, filling intervals from shortest to longest.', time: 'O(n^3)', space: 'O(n^2)' },
  ],
}

function GuessNumberIiVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <GuessNumberIiScene run={run} step={step} />} renderReasoning={({ step }) => <p>{step.why}</p>} />
}

export default withProblemStory(GuessNumberIiVisualizer, storyGuide);
