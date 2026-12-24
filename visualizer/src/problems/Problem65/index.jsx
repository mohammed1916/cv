import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/local--65.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ValidNumberScene from './ValidNumberScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '65',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'String s (letters, digits, + - .; 1–20 characters)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n) for one scan of the string. Space is O(1) for the four flags.',
  question: 'Decide whether a short string is a well-formed decimal number, with an optional sign, optional dot, and optional exponent that must have digits on both sides.',
  approaches: [
    { name: 'Flag scan', intuition: 'Read left to right, tracking whether a digit, a dot and an exponent have appeared, and reject a sign or dot that appears in the wrong place.', time: 'O(n)', space: 'O(1)' },
  ],
}

function ValidNumberVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ValidNumberScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><ValidNumberVisualizer /></StoryGuideContext.Provider>
}
