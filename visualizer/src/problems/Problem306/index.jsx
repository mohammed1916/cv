import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/additive-number.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import AdditiveNumberScene from './AdditiveNumberScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '306',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON with num, or the digits alone',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ num: example.num }) })),
  complexity: 'Try O(n^2) splits; each extension is one BigInt addition and a prefix check over at most n digits. Time is O(n^3) worst case for n <= 35, space O(n) for the terms.',
  question: 'Decide whether a digit string can be read as a sequence of at least three numbers where each number after the first two is the sum of the two before it, with no term having a leading zero.',
  approaches: [
    { name: 'Try every first two terms, then extend', intuition: 'Fixing the first two terms determines the rest, so check each split and extend while the expected sum appears next.', time: 'O(n^3) worst case', space: 'O(n)' },
  ],
}

function AdditiveNumberVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <AdditiveNumberScene run={run} step={step} />} />
}

export default withProblemStory(AdditiveNumberVisualizer, storyGuide);
