import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/guess-number-higher-or-lower.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import GuessNumberScene from './Problem374Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '374',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n ; picked number (for example 73 ; 46)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.n} ; ${example.pick}` })),
  complexity: 'Time is O(log n) guess calls. Space is O(1).',
  question: 'A number was picked from 1 to n. Using a guess oracle that says whether your guess is too high, too low or correct, find the picked number.',
  approaches: [
    { name: 'Binary search on the range', intuition: 'Guess the middle of [left, right]. A too-high answer removes mid and everything above; a too-low answer removes mid and everything below.', time: 'O(log n)', space: 'O(1)' },
  ],
}

function GuessNumberVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <GuessNumberScene run={run} step={step} />} renderReasoning={({ step }) => <p>{step.why}</p>} />
}

export default withProblemStory(GuessNumberVisualizer, storyGuide);
