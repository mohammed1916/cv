import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/edit-distance.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import EditDistanceScene from './EditDistanceScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '72',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'word1 (line 1) and word2 (line 2)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.w1}\n${example.w2}` })),
  complexity: 'Time is O(m × n) for word lengths m and n: one table cell per pair of prefixes. Space is O(m × n) for the full table shown here.',
  question: 'Given two words, find the fewest single-character insertions, deletions and replacements that turn the first word into the second.',
  approaches: [
    { name: 'Prefix table', intuition: 'Let dp[i][j] be the answer for the first i and j characters. Equal last letters copy the diagonal; otherwise add one to the cheapest of delete, insert or replace.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

const renderVisual = ({ run, step }) => <EditDistanceScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function EditDistanceVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

