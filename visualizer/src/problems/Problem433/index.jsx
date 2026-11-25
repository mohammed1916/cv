import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/minimum-genetic-mutation.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import GeneMutationScene from './Problem433Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '433',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Start gene, end gene, then bank genes (8 letters each from A, C, G, T)',
  examples: authoredExamples.map(example => ({ label: example.label, input: [example.start, example.end, ...example.bank].join(' ') })),
  complexity: 'Let B be the bank size. Each dequeued gene tries 24 one-letter changes, so the search is O(24 × B) lookups plus the queue work. Space is O(B) for the visited set and queue.',
  question: 'Find the fewest one-letter changes that turn a start gene into an end gene, where every intermediate gene must appear in a given bank.',
  approaches: [
    { name: 'Breadth-first search over bank genes', intuition: 'Explore genes in order of mutation count; the first time the end gene is produced, its step count is the fewest possible.', time: 'O(24 × B)', space: 'O(B)' },
  ],
}

function MinGeneticMutationVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <GeneMutationScene run={run} step={step} />} />
}

export default withProblemStory(MinGeneticMutationVisualizer, storyGuide);
