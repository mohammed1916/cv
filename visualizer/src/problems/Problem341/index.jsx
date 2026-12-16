import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/flatten-nested-list-iterator.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FlattenNestedListScene from './FlattenNestedListScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '341',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Nested list as JSON, e.g. [[1,1],2,[1,1]]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.inputs) })),
  complexity: 'Each list is pushed and popped at most once, so total work is O(total elements). Space is O(depth + total items) for the stack.',
  question: 'Design an iterator over a nested list of integers and lists so that next() returns the integers in left-to-right flattened order and hasNext() reports whether any remain.',
  approaches: [
    { name: 'Explicit stack of pending items', intuition: 'Keep the items in reverse on a stack. hasNext() expands lists on top until an integer is exposed, and next() pops it.', time: 'Amortised O(1) per call', space: 'O(depth + items)' },
  ],
};

function FlattenNestedListVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FlattenNestedListScene run={run} step={step} />} />;
}

export default withProblemStory(FlattenNestedListVisualizer, storyGuide);
