import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/read-n-characters-given-read4.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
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

const renderVisual = ({ run, step }) => <ReadNCharactersScene run={run} step={step} />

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

export default function ReadNCharactersVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Read4 fills a small buffer. Characters that are not copied out are kept for the next call, so nothing is lost between reads."}</p></>} />
}
