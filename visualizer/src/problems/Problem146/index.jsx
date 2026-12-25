import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/lrucache.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LRUCacheScene from './LRUCacheScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '146',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Operations (JSON: {"commands": [...], "args": [...]})',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ commands: example.commands, args: example.argsList }),
  })),
  complexity: 'Each get and put is O(1) expected time with a hash map plus a doubly linked list, because every move and eviction is a constant number of pointer changes. Space is O(capacity).',
  intuition: 'We do this step and repeat it until every operation has run, keeping the most recently used key at the front and evicting from the back when the cache is full.',
  question: 'Design a cache that holds at most a fixed number of keys. Reading or writing a key makes it most recently used, and a new key beyond capacity evicts the least recently used one.',
  approaches: [
    { name: 'Hash map and doubly linked list', intuition: 'The map finds a node by key, and the list keeps recency order so the least recent node is always at the back and can be unlinked in O(1).', time: 'O(1) per operation', space: 'O(capacity)' },
  ],
}

const renderVisual = ({ run, step }) => <LRUCacheScene run={run} step={step} />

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

export default function LRUCacheVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

