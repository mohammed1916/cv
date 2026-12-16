import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/transpose-file.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TransposeFileScene from './TransposeFileScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '194',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Table contents (space-separated fields, one row per line)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input.join('\n') })),
  complexity: 'Time is O(rows × columns) because every field is read once. Extra space is O(rows) for one column of cells at a time, plus the output.',
  question: 'Given a whitespace-separated table, print its transpose: output line c holds the c-th field of every row, separated by single spaces.',
  intuition: 'We take one column at a time, collect that field from every row, print it as one line, and repeat until every column has been printed.',
  approaches: [
    { name: 'Column-major collection', intuition: 'For each column index, walk the rows in order, collect that field, and print the collected cells as one line.', time: 'O(rows × columns)', space: 'O(rows)' },
  ],
};

function TransposeFileVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TransposeFileScene run={run} step={step} />} />;
}

export default withProblemStory(TransposeFileVisualizer, storyGuide);
