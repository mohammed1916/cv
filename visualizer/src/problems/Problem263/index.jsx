import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/263.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import UglyNumberScene from './UglyNumberScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '263',
  parse: parseInput,
  build: n => assertWorkspaceRun(algorithm, buildTrace(n)),
  inputLabel: 'Integer n (or a one-item array such as [14])',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(log n) divisions by 2, 3 and 5. Space is O(1).',
  question: 'Given an integer n, decide whether it is ugly: positive, with no prime factor other than 2, 3 and 5.',
  approaches: [
    { name: 'Divide out 2, 3 and 5', intuition: 'Remove every factor of 2, then 3, then 5. If the value is 1 at the end, every prime factor was one of those three.', time: 'O(log n)', space: 'O(1)' },
  ],
}

function UglyNumberVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <UglyNumberScene run={run} step={step} />} />
}

export default withProblemStory(UglyNumberVisualizer, storyGuide);
