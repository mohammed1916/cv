import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--83.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import RemoveDuplicatesSortedListScene from './RemoveDuplicatesSortedListScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '83',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Sorted list (JSON array of integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: `Time is O(n): current moves forward and each node is bypassed at most once. Space is O(1) beyond the list. The visual shows at most ${VISUAL_LIMIT} nodes.`,
  question: 'Given a sorted linked list, remove the repeated nodes so that each value appears once. The list is returned in the same order.',
  approaches: [
    { name: 'Single pass with a bypass pointer', intuition: 'Because equal values are adjacent, compare each node with its successor. If they match, link past the successor and compare again; otherwise move forward.', time: 'O(n)', space: 'O(1)' },
  ],
}

function RemoveDuplicatesSortedListVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RemoveDuplicatesSortedListScene run={run} step={step} />} />
}

export default withProblemStory(RemoveDuplicatesSortedListVisualizer, storyGuide);
