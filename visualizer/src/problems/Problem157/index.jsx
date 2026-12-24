import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/read-n-characters-given-read4.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReadNCharactersScene from './ReadNCharactersScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '157',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON with file (lowercase letters and underscores) and n',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ file: example.file, n: example.n }) })),
  complexity: 'Time is O(n) read4 work: each call moves the pointer by up to four characters. Extra space is a four-character buffer plus the answer.',
  intuition: 'We do this step and repeat it until we have n characters or read4 gives a short chunk. Each read4 call copies only what is still needed.',
  question: 'The file can be reached only through read4, which returns at most four characters and moves a hidden pointer. Build read(n): copy up to n characters into the answer, calling read4 only as often as needed.',
  approaches: [
    { name: 'Loop over read4 chunks', intuition: 'Call read4 into a four-slot buffer, copy only the characters still needed, and stop on an empty or short chunk, because a short chunk means the file ended.', time: 'O(n)', space: 'O(1) beyond the answer' },
  ],
}

function ReadNCharactersVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ReadNCharactersScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><ReadNCharactersVisualizer /></StoryGuideContext.Provider>
}
