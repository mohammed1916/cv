import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/hamming-distance.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem461Scene from './Problem461Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '461',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Two integers x and y, e.g. 341, 682',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.x}, ${example.y}` })),
  complexity: 'Time is O(b) where b is the bit length of x XOR y (at most 31 steps for values up to 2^31 - 1). Space is O(1).',
  question: 'Given two integers, return how many bit positions differ between their binary forms.',
  intuition: 'We XOR the two numbers and repeat: read the lowest bit, count it, and shift right, until no set bits remain.',
  approaches: [
    { name: 'XOR and count set bits', intuition: 'XOR leaves a 1 exactly where the bits differ. Count those 1s by reading the lowest bit and shifting right.', time: 'O(b)', space: 'O(1)' },
  ],
}

function Problem461Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem461Scene run={run} step={step} />} />
}

export default withProblemStory(Problem461Visualizer, storyGuide);
