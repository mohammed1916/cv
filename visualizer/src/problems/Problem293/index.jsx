import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/293.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FlipGameScene from './FlipGameScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '293',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'State of + and - characters',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input[0] })),
  complexity: 'Time is O(n × n) because each recorded state is a copy of length n. Space is O(n × k) for the k states returned.',
  intuition: 'We do this step and repeat it until every adjacent pair has been checked. Each pair of plus signs gives exactly one next state.',
  question: 'Given a row of + and - characters, a move turns two adjacent plus signs into two minus signs. List every state reachable by one move.',
  approaches: [
    { name: 'Single left-to-right scan', intuition: 'Check each adjacent pair once. Every "++" pair gives exactly one next state, so the scan can record the state as it goes.', time: 'O(n²) for copying states', space: 'O(n²) for the output' },
  ],
}

function FlipGameVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FlipGameScene run={run} step={step} />} />
}

export default withProblemStory(FlipGameVisualizer, storyGuide);
