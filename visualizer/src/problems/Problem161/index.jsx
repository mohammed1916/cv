import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/one-edit-distance.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import OneEditScene from './OneEditScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '161',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON with s and t (lowercase, up to 30 characters each)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ s: example.s1, t: example.s2 }) })),
  complexity: 'Time is O(n): one scan to the first difference, then one comparison of the tails. Space is O(1) beyond the strings themselves, because only indices are tracked.',
  intuition: 'We compare characters from the front and repeat until the first mismatch or the end of the shorter string, then check what the one edit must still fix.',
  question: 'Given two strings, decide whether exactly one insert, delete or replace turns one into the other. Two equal strings are not one edit apart.',
  approaches: [
    { name: 'Scan to the first difference', intuition: 'Make s the shorter string. Skip the matching prefix. At the first mismatch, the one allowed edit is forced: replace when lengths are equal, insert otherwise. Then the remaining characters must match exactly.', time: 'O(n)', space: 'O(1)' },
  ],
}

function OneEditVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <OneEditScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><OneEditVisualizer /></StoryGuideContext.Provider>
}
