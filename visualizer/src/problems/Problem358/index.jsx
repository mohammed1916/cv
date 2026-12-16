import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/rearrange-string-k-distance-apart.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RearrangeSpacedScene from './Problem358Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '358',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON {"s": lowercase letters, "k": spacing}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ s: example.s, k: example.k }) })),
  complexity: 'Time is O(n log A) with a heap of at most 26 letters, where A is the alphabet size. Space is O(n) for the result.',
  question: 'Rearrange the characters of s so that any two equal characters are at least k positions apart, or report that it is impossible.',
  approaches: [
    { name: 'Greedy heap with cooldown queue', intuition: 'Always place the most frequent character that is out of cooldown; a placed character becomes available again k positions later.', time: 'O(n log A)', space: 'O(n)' },
  ],
}

function RearrangeStringVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RearrangeSpacedScene run={run} step={step} />} />
}

export default withProblemStory(RearrangeStringVisualizer, storyGuide);
