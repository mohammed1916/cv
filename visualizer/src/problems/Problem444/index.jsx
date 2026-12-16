import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/sequence-reconstruction.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SequenceReconstructionScene from './SequenceReconstructionScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '444',
  parse: parseInput,
  build: input => assertWorkspaceRun(algorithm, buildTrace(input)),
  inputLabel: 'org and seqs (JSON object)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ org: example.org, seqs: example.seqs }) })),
  complexity: 'Time is O(n + total sequence length): each adjacent pair adds one edge and each node is placed once. Space is O(n + total sequence length) for the graph.',
  question: 'Given the original sequence org and a list of sequences, decide whether org is the only shortest sequence that contains every given sequence as a subsequence.',
  approaches: [
    { name: 'Topological sort with a uniqueness check', intuition: 'Build precedence edges from adjacent pairs; org is unique when every step has exactly one available node and it matches org.', time: 'O(n + total length)', space: 'O(n + total length)' },
  ],
}

function SequenceReconstructionVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SequenceReconstructionScene run={run} step={step} />} />
}

export default withProblemStory(SequenceReconstructionVisualizer, storyGuide);
