import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/local--68.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TextJustificationScene from './TextJustificationScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '68',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object: {"words": [...], "maxWidth": n}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ words: example.words, maxWidth: example.maxWidth }),
  })),
  complexity: 'Time is O(total characters) for the packing plus the output size, which is O(number of lines × maxWidth). Space is O(output) for the finished lines.',
  question: 'Arrange a list of words into lines of exactly maxWidth characters. Pack as many words per line as fit with one space between them, spread extra spaces evenly with the leftmost gaps wider, and left-justify the last line.',
  approaches: [
    { name: 'Greedy packing, then justify each line', intuition: 'Fill each line with as many words as fit, close it when the next word would overflow, then distribute the spare spaces across the gaps. A single-word line and the last line are left-justified.', time: 'O(total characters + lines × maxWidth)', space: 'O(lines × maxWidth)' },
  ],
}

function TextJustificationVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TextJustificationScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><TextJustificationVisualizer /></StoryGuideContext.Provider>
}
