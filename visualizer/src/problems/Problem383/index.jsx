import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--383.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RansomNoteScene from './RansomNoteScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '383',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Ransom note (line 1) and magazine (line 2)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.ransomNote}\n${example.magazine}` })),
  complexity: 'Time is O(n + m) for a ransom note of length n and a magazine of length m. Space is O(k), where k is the number of distinct letters (at most 26).',
  question: 'Decide whether the letters of one string can be cut from another, using each magazine letter at most once.',
  approaches: [
    { name: 'Count and spend', intuition: 'Count every magazine letter once, then take one copy per ransom-note letter and fail as soon as a letter has no copy left.', time: 'O(n + m)', space: 'O(1) for lowercase letters' },
  ],
}

function RansomNoteVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RansomNoteScene run={run} step={step} />} />
}

export default withProblemStory(RansomNoteVisualizer, storyGuide);
