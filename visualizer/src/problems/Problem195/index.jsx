import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/tenth-line.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TenthLineScene from './TenthLineScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '195',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'File contents (one line per row)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input.join('\n') })),
  complexity: 'Time is O(line 10) because the scan stops at the tenth line. Extra space is O(1).',
  question: 'Given a text file, print only its tenth line. If the file has fewer than ten lines, print nothing.',
  approaches: [
    { name: 'Count while scanning', intuition: 'Count lines from one, print the line whose count reaches ten, and stop.', time: 'O(10) for the scan', space: 'O(1)' },
  ],
};

function TenthLineVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TenthLineScene run={run} step={step} />} />;
}

export default withProblemStory(TenthLineVisualizer, storyGuide);
