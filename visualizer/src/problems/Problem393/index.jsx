import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/utf-8-validation.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem393Scene from './Problem393Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '393',
  intuition: 'We read each byte and repeat while a multi-byte character still owes continuation bytes, until a byte breaks the pattern or the input ends.',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Bytes (JSON array of integers 0–255)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.data) })),
  complexity: 'Time is O(n) for n bytes, with one pass and constant extra state. Space is O(1) because only the number of owed continuation bytes is kept.',
  question: 'Given an array of integers where each value is one byte, decide whether the bytes form a valid UTF-8 encoding under the bit-pattern rules.',
  approaches: [
    { name: 'Count owed continuation bytes', intuition: 'A lead byte fixes how many 10xxxxxx bytes must follow. Track that count and reject any byte that breaks the pattern.', time: 'O(n)', space: 'O(1)' },
  ],
}

function Problem393Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem393Scene run={run} step={step} />} />
}

export default withProblemStory(Problem393Visualizer, storyGuide);
