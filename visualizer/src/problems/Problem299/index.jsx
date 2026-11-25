import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/bulls-and-cows.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BullsAndCowsScene from './BullsAndCowsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '299',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'secret,guess (equal-length digit strings)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.secret},${example.guess}` })),
  complexity: 'Two passes over the digits give O(n) time. The ten digit tallies make the extra space O(1).',
  question: 'Given a secret number and a guess of the same length, count the bulls (right digit, right place) and cows (right digit, wrong place), and return the hint as xAyB.',
  approaches: [
    { name: 'Two passes with digit tallies', intuition: 'Count exact matches first and tally the unmatched secret digits. Then spend those tallies on unmatched guess digits to count cows.', time: 'O(n)', space: 'O(1)' },
  ],
}

function BullsAndCowsVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <BullsAndCowsScene run={run} step={step} />} />
}

export default withProblemStory(BullsAndCowsVisualizer, storyGuide);
