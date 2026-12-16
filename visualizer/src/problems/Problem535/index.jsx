import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/encode-and-decode-tinyurl.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import EncodeAndDecodeTinyURLScene from './EncodeAndDecodeTinyURLScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '535',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Long URLs (one per line; the picture shows up to 8)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.url })),
  complexity: 'Each encode or decode is O(1) expected with hash maps. Space is O(total URL length) for the two maps.',
  question: 'Design a codec: encode a long URL into a short one, and decode the short one back to the original. Any scheme is acceptable as long as decode(encode(url)) returns url.',
  approaches: [
    { name: 'Counter with two hash maps', intuition: 'Give each new long URL the next counter value as its code, and store the mapping both ways. Reuse the code when a URL repeats.', time: 'O(1) expected per call', space: 'O(n) total URL length' },
  ],
};

function EncodeAndDecodeTinyURLVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <EncodeAndDecodeTinyURLScene run={run} step={step} />} />;
}

export default withProblemStory(EncodeAndDecodeTinyURLVisualizer, storyGuide);
