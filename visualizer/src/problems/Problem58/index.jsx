import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/length-of-last-word.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LengthOfLastWordScene from './LengthOfLastWordScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '58',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Text of letters and spaces',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n): each character is visited at most once. Space is O(1).',
  question: 'Given a string of English letters and spaces that contains at least one word, return the length of its last word. Words are separated by spaces, and trailing spaces do not count.',
  approaches: [
    { name: 'Scan from the right', intuition: 'Skip trailing spaces, then count letters until the next space or the start. Earlier words never matter.', time: 'O(n)', space: 'O(1)' },
  ],
}

function LengthOfLastWordVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LengthOfLastWordScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><LengthOfLastWordVisualizer /></StoryGuideContext.Provider>
}
