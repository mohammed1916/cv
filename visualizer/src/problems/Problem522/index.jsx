import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/longest-uncommon-subsequence-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LongestUncommonSubsequenceIIScene from './LongestUncommonSubsequenceIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '522',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Strings as a JSON array',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.strs) })),
  intuition: 'Try the longest strings first. The first one that no other string contains is the answer, because a whole string is always a valid candidate.',
  complexity: 'Time is O(n^2 * L) for n strings of length up to L, since each candidate is tested against the others. Space is O(n * L) for the sorted copy.',
  question: 'Given several strings, return the length of the longest string that is a subsequence of exactly one of them, or -1 if no such string exists.',
  approaches: [
    { name: 'Longest-first with containment test', intuition: 'Sort longest first. The first entry that is not a subsequence of any other entry is the answer, because a whole entry is always a valid candidate.', time: 'O(n^2 * L)', space: 'O(n * L)' },
  ],
}

function LongestUncommonSubsequenceIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LongestUncommonSubsequenceIIScene run={run} step={step} />} />
}

export default withProblemStory(LongestUncommonSubsequenceIIVisualizer, storyGuide);
