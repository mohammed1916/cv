import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/russian-doll-envelopes.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RussianDollEnvelopesScene from './RussianDollEnvelopesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '354',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'width,height pairs separated by ; (for example 3,5; 6,8)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: example.envelopes.map(([w, h]) => `${w},${h}`).join('; '),
  })),
  complexity: 'Time is O(n log n) for the sort plus O(n log n) for the binary searches. Space is O(n) for the tails list.',
  question: 'Find the largest number of envelopes that can nest inside each other, where an envelope fits only when both its width and height are strictly smaller.',
  approaches: [
    { name: 'Sort and longest increasing subsequence', intuition: 'Sort by width ascending and height descending so equal widths cannot chain, then run the tails binary-search LIS on heights.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function RussianDollEnvelopesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RussianDollEnvelopesScene run={run} step={step} />} />
}

export default withProblemStory(RussianDollEnvelopesVisualizer, storyGuide);
