import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/happy-number.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import HappyChainScene from './HappyChainScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '202',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (whole number)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(log n) per step over a short sequence: the values fall quickly, so the seen set stays small. Space is O(s) for s distinct values seen.',
  question: 'Decide whether a number is happy: repeatedly replace it by the sum of the squares of its digits, and check whether the process reaches 1.',
  approaches: [
    { name: 'Seen set cycle detection', intuition: 'Keep every value in a set. Reaching 1 means happy; seeing a value again means the process loops forever.', time: 'O(log n) steps in practice', space: 'O(s)' },
  ],
}

function HappyNumberVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <HappyChainScene run={run} step={step} />} />
}

export default withProblemStory(HappyNumberVisualizer, storyGuide);
