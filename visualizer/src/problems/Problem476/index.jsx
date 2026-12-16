import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/number-complement.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import NumberComplementScene from './NumberComplementScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '476',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'num (positive integer below 2^31)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.num) })),
  complexity: 'Time is O(log num), one step per significant bit. Space is O(1).',
  question: 'Given a positive integer, return the number obtained by flipping every bit inside its binary representation, without leading zeros.',
  approaches: [
    { name: 'Mask of significant bits', intuition: 'Build an all-ones mask whose width equals the binary length of num, then XOR it with num.', time: 'O(log num)', space: 'O(1)' },
  ],
}

function NumberComplementVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <NumberComplementScene run={run} step={step} />} />
}

export default withProblemStory(NumberComplementVisualizer, storyGuide);
