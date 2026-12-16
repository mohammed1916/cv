import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/longest-substring-k-distinct.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LongestSubstringScene from './LongestSubstringScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '340',
  intuition: 'We extend the window one character at a time and repeat until the right edge reaches the end.',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON with s (string) and k (non-negative integer)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ s: example.s, k: example.k }) })),
  complexity: 'Time is O(n) because each index enters and leaves the window once, with a count map of at most k+1 keys. Space is O(min(n, alphabet size)).',
  question: 'Given a string and a limit k, find the length of the longest contiguous piece that contains at most k different characters.',
  approaches: [
    { name: 'Sliding window with counts', intuition: 'Extend the right edge, and while the window has too many distinct characters, advance the left edge. Track the longest valid window.', time: 'O(n)', space: 'O(min(n, alphabet))' },
  ],
};

function LongestSubstringVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LongestSubstringScene run={run} step={step} />} />;
}

export default withProblemStory(LongestSubstringVisualizer, storyGuide);
