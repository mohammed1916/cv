import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--219.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ContainsDuplicateIIIScene from './ContainsDuplicateIIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '220',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'nums, k and t, as [a, b, c] k=<number> t=<number>',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: `${JSON.stringify(example.nums)} k=${example.k} t=${example.t}`,
  })),
  complexity: 'This trace scans the window for each index: O(n × min(k, n)) time, O(min(n, k)) space. A bucket-based method reaches O(n) expected time (not traced here).',
  question: 'Given an integer array and k and t, decide whether two different indices are at most k apart and their values differ by at most t.',
  approaches: [
    { name: 'Window scan', intuition: 'Keep the last k indices. For each new value, compare it against the window and drop the index that is now too far away.', time: 'O(n × min(k, n))', space: 'O(min(n, k))' },
  ],
};

function ContainsDuplicateIIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ContainsDuplicateIIIScene run={run} step={step} />} />
}

export default withProblemStory(ContainsDuplicateIIIVisualizer, storyGuide);
