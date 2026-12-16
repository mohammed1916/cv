import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/reverse-string-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReverseStringIIScene from './ReverseStringIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '541',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: {"s": "text", "k": n}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ s: example.s, k: example.k }),
  })),
  complexity: 'Time is O(n): each character is moved at most once. Space is O(n) for the character list. The visual view is limited to 60 characters.',
  question: 'Given a string s and a number k, reverse the first k characters of every block of 2k characters. If fewer than k characters remain in the last block, reverse them all. Return the changed string.',
  approaches: [
    { name: 'Walk blocks of 2k and reverse each head', intuition: 'Step the block start by 2k. For each start, reverse the segment that begins there and runs for k characters or to the end of the string.', time: 'O(n)', space: 'O(n)' },
  ],
}

function ReverseStringII() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ReverseStringIIScene run={run} step={step} />} />
}

export default withProblemStory(ReverseStringII, storyGuide);
