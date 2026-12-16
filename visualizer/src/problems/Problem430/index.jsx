import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/flatten-multilevel-dll.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MultilevelListScene from './MultilevelListScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '430',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Chain with child lists, e.g. 3->7->null with child [9->null] at 3',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.structure })),
  complexity: 'Time is O(n) because each node is visited once, and the tail walk for each child list is paid once. Space is O(d) for the recursion depth d.',
  question: 'A doubly linked list has next and prev pointers, and some nodes have a child pointer to another list of the same kind. Flatten the structure so every node appears in one list, in depth-first order, with correct prev and next pointers and no child pointers.',
  approaches: [
    { name: 'Recursive splice', intuition: 'Flatten a node child list first, then splice it between the node and its saved next node, and reconnect the tail.', time: 'O(n)', space: 'O(d)' },
  ],
}

function MultilevelListVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MultilevelListScene run={run} step={step} />} />
}

export default withProblemStory(MultilevelListVisualizer, storyGuide);
