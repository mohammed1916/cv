import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/one-edit-distance.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import OneEditScene from './OneEditScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '161',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON with s and t (lowercase, up to 30 characters each)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ s: example.s1, t: example.s2 }) })),
  complexity: 'Time is O(n): one scan to the first difference, then one comparison of the tails. Space is O(1) beyond the strings themselves, because only indices are tracked.',
  intuition: 'We compare characters from the front and repeat until the first mismatch or the end of the shorter string, then check what the one edit must still fix.',
  question: 'Given two strings, decide whether exactly one insert, delete or replace turns one into the other. Two equal strings are not one edit apart.',
  approaches: [
    { name: 'Scan to the first difference', intuition: 'Make s the shorter string. Skip the matching prefix. At the first mismatch, the one allowed edit is forced: replace when lengths are equal, insert otherwise. Then the remaining characters must match exactly.', time: 'O(n)', space: 'O(1)' },
  ],
}

const renderVisual = ({ run, step }) => <OneEditScene run={run} step={step} />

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

export default function OneEditVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Compare the strings from the start to the first mismatch. Then either one edit at that spot works, or the rest of the strings must match exactly."}</p></>} />
}
