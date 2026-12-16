import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/nth-digit.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import NthDigitScene from './NthDigitScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '400',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Position n (1 to 2^31 - 1)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.n })),
  complexity: 'Time is O(d) for d up to 10 digit lengths, because each block is skipped in constant time. Space is O(1).',
  intuition: 'We do this step and repeat it, skipping whole blocks of numbers, until the position falls inside one block.',
  question:'Concatenate the positive integers 1, 2, 3, … into one digit string. Return the digit at 1-based position n.',
  approaches: [
    { name: 'Skip whole digit-length blocks', intuition: 'All numbers with d digits occupy a known number of digits. Skip blocks until n falls inside one, then the number and the digit offset follow by division and modulus.', time: 'O(log n)', space: 'O(1)' },
  ],
}

function NthDigitVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <NthDigitScene run={run} step={step} />} />
}

export default withProblemStory(NthDigitVisualizer, storyGuide);
