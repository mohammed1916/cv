import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--203.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RemoveLinkedListScene from './RemoveLinkedListScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '203',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'List (JSON array) on line 1, val on line 2',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${JSON.stringify(example.head)}\n${example.val}` })),
  complexity: 'Time is O(n) for a list of n nodes: each node is inspected once. Space is O(1) beyond the list, because the dummy node and two pointers are the only additions.',
  question: 'Given a singly linked list and a value val, remove every node whose value equals val and return the new head.',
  approaches: [
    { name: 'Dummy head with prev pointer', intuition: 'A dummy node in front of the head makes the first node removable like any other. When a node matches, prev skips it; otherwise prev advances.', time: 'O(n)', space: 'O(1)' },
  ],
}

function RemoveLinkedListVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RemoveLinkedListScene run={run} step={step} />} />
}

export default withProblemStory(RemoveLinkedListVisualizer, storyGuide);
