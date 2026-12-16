import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/lonely-pixel-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LonelyPixelIIScene from './LonelyPixelIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '533',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Input (JSON object with picture and N)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ picture: example.picture, N: example.N }) })),
  complexity: 'Time is O(m x n x m) in this direct form: each black pixel scans its column and compares rows. Space is O(m + n) for the counts plus the row texts.',
  question: 'Count black pixels that have exactly N black pixels in their row and column, where every row sharing the pixel\'s column is identical to the pixel\'s row.',
  approaches: [
    { name: 'Counts, then identical-row check', intuition: 'Count rows and columns first. For each black pixel whose counts equal N, compare every black row in its column with its own row as text.', time: 'O(m x n x m)', space: 'O(m + n)' },
  ],
};

function LonelyPixelIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LonelyPixelIIScene run={run} step={step} />} />;
}

export default withProblemStory(LonelyPixelIIVisualizer, storyGuide);
