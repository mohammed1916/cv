import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--379.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PhoneDirectoryScene from './PhoneDirectoryScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '379',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Input JSON: {"maxNumbers": n, "operations": [...]}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ maxNumbers: example.maxNumbers, operations: example.operations }) })),
  complexity: 'get and check are O(1) amortised with flags plus a released stack; release is O(1).',
  intuition: 'We do this step and repeat it for each operation: get reuses a released number first, and a fresh number only when none is waiting.',
  question: 'Design a directory of maxNumbers slots that hands out a free number, checks whether a number is free, and takes numbers back.',
  approaches: [
    { name: 'Flags, released stack and fresh pointer', intuition: 'Keep one in-use flag per number, a stack of released numbers for reuse, and a pointer to the first never-used number.', time: 'O(1) per operation', space: 'O(maxNumbers)' },
  ],
}

function PhoneDirectoryVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PhoneDirectoryScene run={run} step={step} />} />
}

export default withProblemStory(PhoneDirectoryVisualizer, storyGuide);
