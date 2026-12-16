import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/odd-even-linked-list.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import OddEvenLinkedListScene from './OddEvenLinkedListScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '328',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON input: { "values": [integers] } listing the nodes in order',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ values: example.values }) })),
  complexity: 'Time is O(n): each node is visited once and only pointers change. Space is O(1) extra pointers.',
  question: 'Given the head of a singly linked list, regroup the nodes so that nodes at odd positions come first, then nodes at even positions, keeping the relative order inside each group.',
  approaches: [
    { name: 'Two interleaved chains', intuition: 'Walk odd and even together, linking alternate nodes into two chains, then attach the even chain to the end of the odd chain.', time: 'O(n)', space: 'O(1)' },
    { name: 'Copy values into two arrays', intuition: 'Collect odd-position and even-position values, then rebuild the list. Simple, but it allocates extra space.', time: 'O(n)', space: 'O(n)' },
  ],
};

function OddEvenLinkedListVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <OddEvenLinkedListScene run={run} step={step} />} />;
}

export default withProblemStory(OddEvenLinkedListVisualizer, storyGuide);
