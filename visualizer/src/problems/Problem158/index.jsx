import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/read-n-characters-given-read4-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import ReadNCharactersIIScene from './ReadNCharactersIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '158',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON with file and calls (list of requested lengths)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ file: example.file, calls: example.calls }) })),
  complexity: 'Each character is pulled by read4 once and copied out once, so total work is linear in the characters consumed. Extra space is the cache, at most four characters.',
  question: 'The file is reached only through read4, and read(n) may be called many times. Each call returns the next n characters after the previous call, so characters that read4 returned but a call did not need must wait in a cache.',
  approaches: [
    { name: 'Cache the leftovers of read4', intuition: 'Keep the unused tail of the last four-character chunk. Each call drains the cache first, pulls a new chunk only when the cache is empty, and stops early at end of file.', time: 'O(total characters)', space: 'O(1) cache of at most four characters' },
  ],
}

const renderVisual = ({ run, step }) => <ReadNCharactersIIScene run={run} step={step} />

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

export default function ReadNCharactersIIVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"A read can ask for fewer characters than a block returns, so the unused characters from the last block are cached for the next read."}</p></>} />
}
