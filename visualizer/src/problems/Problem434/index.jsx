import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/number-of-segments-in-a-string.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SegmentScanScene from './Problem434Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '434',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'String s (letters, digits, listed symbols, and spaces; up to 300 characters)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n): one pass over the characters, checking each one against its left neighbour. Space is O(1) for the counter.',
  question: 'Count the segments in a string, where a segment is a maximal run of non-space characters.',
  approaches: [
    { name: 'Count segment starts in one scan', intuition: 'A segment begins at a non-space character whose left neighbour is a space or the string start, so counting those positions counts the segments.', time: 'O(n)', space: 'O(1)' },
  ],
}

function NumberOfSegmentsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SegmentScanScene run={run} step={step} />} />
}

export default withProblemStory(NumberOfSegmentsVisualizer, storyGuide);
