import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/power-of-three.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PowerofThreeScene from './PowerofThreeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '326',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON input: { "n": integer }',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ n: example.n }) })),
  complexity: 'Time is O(log3 n): each division removes one base-3 digit. Space is O(1).',
  question: 'Given an integer n, return true if it is a power of three, meaning some integer k has n = 3^k.',
  approaches: [
    { name: 'Repeated division', intuition: 'Divide by three while the remainder is zero, then check whether the value left is exactly 1.', time: 'O(log3 n)', space: 'O(1)' },
    { name: 'Largest power as divisor', intuition: 'Within the 32-bit range, 3^19 is the largest power of three, so n is a power exactly when it divides 3^19 evenly.', time: 'O(1)', space: 'O(1)' },
  ],
};

function PowerofThreeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PowerofThreeScene run={run} step={step} />} />;
}

export default withProblemStory(PowerofThreeVisualizer, storyGuide);
