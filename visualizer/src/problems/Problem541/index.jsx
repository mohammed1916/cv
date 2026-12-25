import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/reverse-string-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReverseStringIIScene from './ReverseStringIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '541',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: {"s": "text", "k": n}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ s: example.s, k: example.k }),
  })),
  complexity: 'Time is O(n): each character is moved at most once. Space is O(n) for the character list. The visual view is limited to 60 characters.',
  question: 'Given a string s and a number k, reverse the first k characters of every block of 2k characters. If fewer than k characters remain in the last block, reverse them all. Return the changed string.',
  approaches: [
    { name: 'Walk blocks of 2k and reverse each head', intuition: 'Step the block start by 2k. For each start, reverse the segment that begins there and runs for k characters or to the end of the string.', time: 'O(n)', space: 'O(n)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ReverseStringIIScene run={run} step={step} />

// The reasoning line is the trace's own explanation of the frame (why, then what happened).
const renderReasoning = ({ step }) => <p>{[step.why, step.message].filter(Boolean).join(' ')}</p>

// Edge cases whose example input parses with this folder's parse step; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { definition.parse(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function ReverseStringII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderReasoning={renderReasoning} renderVisual={renderVisual} />
}

export default ReverseStringII;
