import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/261.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import GraphValidTreeScene from './GraphValidTreeScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '261',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Graph as [n, edges] (JSON)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n + m) with path halving, effectively O((n + m) α(n)). Space is O(n) for the parent array.',
  question: 'Given n nodes labelled 0 to n − 1 and a list of undirected edges, decide whether the edges form a valid tree.',
  approaches: [
    { name: 'Edge count plus union-find', intuition: 'Check that there are n − 1 edges, then union the endpoints of each edge. An edge whose endpoints already share a root closes a cycle.', time: 'O((n + m) α(n))', space: 'O(n)' },
  ],
}

const renderVisual = ({ run, step }) => <GraphValidTreeScene run={run} step={step} />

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

export default function GraphValidTreeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"A graph with n nodes is a tree exactly when it has n - 1 edges and no cycle, so both facts are checked with one merge pass."}</p></>} />
}
