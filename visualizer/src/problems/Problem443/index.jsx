import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/string-compression.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import StringCompressionScene from './StringCompressionScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '443',
  parse: parseInput,
  build: input => assertWorkspaceRun(algorithm, buildTrace(input)),
  inputLabel: 'chars (JSON array of single characters)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.chars) })),
  complexity: 'Time is O(n): read moves forward once and write never passes read. Extra space is O(1), since the array is compressed in place.',
  question: 'Compress a character array in place: replace each maximal run by its character followed by its count when the count is above one. Return the new length.',
  approaches: [
    { name: 'Two pointers in place', intuition: 'Read scans a run while write places the character and then its digits behind it; write never overtakes read.', time: 'O(n)', space: 'O(1)' },
  ],
}

function StringCompressionVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <StringCompressionScene run={run} step={step} />} />
}

export default withProblemStory(StringCompressionVisualizer, storyGuide);
