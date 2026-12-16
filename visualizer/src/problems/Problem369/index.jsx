import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/plus-one-linked-list.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem369Scene from './Problem369Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '369',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'values (JSON array of digits 0 to 9, most significant first)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.values) })),
  complexity: 'Time is O(n) for n digits: one forward pass plus one pass to zero the suffix. Space is O(1) beyond the list.',
  question: 'A number is stored as a singly linked list of decimal digits, most significant first. Add one and return the resulting list.',
  approaches: [
    { name: 'Single pass with a sentinel', intuition: 'Remember the last digit that is not 9, since that is where the carry stops. Increment it and zero everything after it. A sentinel in front handles the all-nines case.', time: 'O(n)', space: 'O(1)' },
  ],
}

function Problem369Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem369Scene run={run} step={step} />} />
}

export default withProblemStory(Problem369Visualizer, storyGuide);
