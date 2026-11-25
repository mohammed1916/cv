import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/freedom-trail.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FreedomTrailScene from './FreedomTrailScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '514',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Ring letters, a space, then key letters',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.ring} ${example.key}` })),
  complexity: 'Time is O(m × n²) for ring length n and key length m, from comparing every reachable source for each matching position. Space is O(n) per layer.',
  question: 'A dial has letters on a ring and a pointer at index 0. Each move rotates the dial one step or presses the button. Find the fewest moves that spell the key.',
  approaches: [
    { name: 'Layered dynamic programming over ring positions', intuition: 'Keep the cheapest cost to have the pointer at each position after each key letter, and extend it by rotations plus one press.', time: 'O(m × n²)', space: 'O(n)' },
  ],
}

function FreedomTrailVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <FreedomTrailScene run={run} step={step} />} />
}

export default withProblemStory(FreedomTrailVisualizer, storyGuide);
