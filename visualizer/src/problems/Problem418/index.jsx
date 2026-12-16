import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--418.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ScreenFitScene from './ScreenFitScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '418',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Sentence, rows and cols (JSON object)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ sentence: example.sentence, rows: example.rows, cols: example.cols }),
  })),
  complexity: 'Time is O(rows + words placed), which is at most O(rows × cols) for the placements. Space is O(sentence length) for the input.',
  question: 'A sentence is repeated across a screen of rows and columns, one word after another with a single space between words, and a word may not be split across rows. How many complete sentences fit on the screen?',
  approaches: [
    { name: 'Greedy row fill with a word pointer', intuition: 'For each row, place words while they fit, carry the next-word pointer over to the next row, and count each wrap back to the first word.', time: 'O(rows + placements)', space: 'O(sentence length)' },
    { name: 'Per-row jump table', intuition: 'Precompute, for each starting word, where the next row begins, then jump rows quickly.', time: 'O(sentence length + rows)', space: 'O(sentence length)' },
  ],
};

function ScreenFitVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ScreenFitScene run={run} step={step} />} />;
}

export default withProblemStory(ScreenFitVisualizer, storyGuide);
