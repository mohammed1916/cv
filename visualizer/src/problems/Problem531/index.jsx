import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/lonely-pixel-i.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LonelyPixelIScene from './LonelyPixelIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '531',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Picture (JSON array of rows, each cell "B" or "W")',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.picture) })),
  complexity: 'Time is O(m x n) for an m by n picture: one pass for the counts and one pass to judge each pixel. Space is O(m + n) for the row and column counts.',
  question: 'Count the black pixels that are the only black pixel in their row and also the only black pixel in their column.',
  approaches: [
    { name: 'Two passes with counts', intuition: 'Count black pixels per row and per column first, then a black pixel is lonely exactly when both of its counts are one.', time: 'O(m x n)', space: 'O(m + n)' },
  ],
};

function LonelyPixelIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LonelyPixelIScene run={run} step={step} />} />;
}

export default withProblemStory(LonelyPixelIVisualizer, storyGuide);
