import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--92.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReverseLinkedListIIScene from './ReverseLinkedListIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '92',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input as JSON: {"list": [...], "left": l, "right": r}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ list: example.list, left: example.left, right: example.right }),
  })),
  complexity: 'Time is O(n): one pass to reach position left, then at most n steps to splice. Space is O(1) beyond the list itself.',
  question: 'Given a singly linked list and two positions, reverse only the nodes between those positions, inclusive, and keep the rest of the list linked.',
  approaches: [
    { name: 'Dummy head and in-place splicing', intuition: 'Walk prev to the node before the window, then repeatedly lift the node after curr and insert it right after prev. Each lift reverses one more pair of links without allocating new nodes.', time: 'O(n)', space: 'O(1)' },
  ],
}

function ReverseLinkedListIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ReverseLinkedListIIScene run={run} step={step} />} />
}

export default withProblemStory(ReverseLinkedListIIVisualizer, storyGuide);
