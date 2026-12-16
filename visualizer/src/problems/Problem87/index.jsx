import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/scramble-string.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ScrambleStringScene from './ScrambleStringScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '87',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with s1 and s2 of equal length, e.g. {"s1":"planet","s2":"netpla"}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ s1: example.s1, s2: example.s2 }) })),
  complexity: 'With memoisation on (substring, substring) pairs, the work is polynomial: about O(n^4) time for length n, because each pair tries n splits and both orientations. Space is the memo table, about O(n^3) entries of substrings.',
  question: 'Two strings are scrambles of each other if one can be produced from the other by repeatedly splitting a string into two non-empty parts and swapping those parts. Decide whether s2 is a scramble of s1.',
  approaches: [
    { name: 'Memoised split recursion', intuition: 'Try every split point. Each split is valid if both halves match either in the same orientation or swapped. Memoise each pair of substrings so repeated pairs are answered once.', time: 'about O(n^4)', space: 'O(n^3) memo entries' },
  ],
}

function ScrambleStringVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ScrambleStringScene run={run} step={step} />} />
}

export default withProblemStory(ScrambleStringVisualizer, storyGuide);
