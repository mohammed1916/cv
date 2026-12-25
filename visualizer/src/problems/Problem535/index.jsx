import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/encode-and-decode-tinyurl.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import EncodeAndDecodeTinyURLScene from './EncodeAndDecodeTinyURLScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '535',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Long URLs (one per line; the picture shows up to 8)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.url })),
  complexity: 'Each encode or decode is O(1) expected with hash maps. Space is O(total URL length) for the two maps.',
  question: 'Design a codec: encode a long URL into a short one, and decode the short one back to the original. Any scheme is acceptable as long as decode(encode(url)) returns url.',
  approaches: [
    { name: 'Counter with two hash maps', intuition: 'Give each new long URL the next counter value as its code, and store the mapping both ways. Reuse the code when a URL repeats.', time: 'O(1) expected per call', space: 'O(n) total URL length' },
  ],
};

const renderVisual = ({ run, step }) => <EncodeAndDecodeTinyURLScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function EncodeAndDecodeTinyURLVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Encoding stores the long URL under a generated short key. Decoding looks that key up in the same table to recover the URL."}</p></>} />
}
