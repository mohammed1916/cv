import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/zigzag-conversion.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ZigzagScene from './ZigzagScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '6',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Line 1: s. Line 2: numRows',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.s}\n${example.numRows}` })),
  complexity: 'Time is O(n) for n characters, one pass that appends each character once. Space is O(n) for the row buckets and the output.',
  question: 'Write the characters of s in a zigzag across numRows rows, then read the rows from top to bottom and return the concatenated string.',
  approaches: [
    { name: 'Row buckets with a direction', intuition: 'Keep a cursor row and a direction. Append each character to the cursor row, reverse direction at the top and bottom rows, then join the buckets.', time: 'O(n)', space: 'O(n)' },
  ],
}

function ZigzagConversionVisualizer() {
  return <GuidedProblemWorkspace definition={definition}
    renderVisual={({ run, step }) => <ZigzagScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><ZigzagConversionVisualizer /></StoryGuideContext.Provider>
}
