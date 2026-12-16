import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--357.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CountUniqueDigitsScene from './Problem357Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '357',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'n (whole number 0–8)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n) for the loop over lengths (big-number multiplication aside). Space is O(1).',
  question: 'Count the integers x with 0 ≤ x < 10^n whose decimal digits are all different.',
  approaches: [
    { name: 'Extend the place choices', intuition: 'Each new place loses one more digit from the available pool, so the count of L-digit unique numbers is 9 × 9 × 8 × … for L places.', time: 'O(n)', space: 'O(1)' },
  ],
}

function CountNumbersWithUniqueDigitsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CountUniqueDigitsScene run={run} step={step} />} />
}

export default withProblemStory(CountNumbersWithUniqueDigitsVisualizer, storyGuide);
