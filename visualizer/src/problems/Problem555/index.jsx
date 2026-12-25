import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/split-strings.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SplitStringsScene from './SplitStringsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '555',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Strings as a JSON array',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.strs) })),
  complexity: 'Time is O(k × L²) for k strings of total length L when each candidate is built in full. Space is O(L).',
  question: 'Strings form a loop, each may be used reversed, and the loop is cut once. Return the largest string that a cut can produce.',
  intuition: 'We try each string in both orientations and repeat every cut position until all choices are checked, keeping the largest string.',
  approaches: [
    { name: 'Cut inside each string in both orientations', intuition: 'The cut lies inside one string. Every other string is best in the orientation max(s, reverse(s)), so only the cut string needs trying both ways and every cut position.', time: 'O(k × L²)', space: 'O(L)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <SplitStringsScene run={run} step={step} />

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

function SplitStringsVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderReasoning={renderReasoning} renderVisual={renderVisual} />
}

export default SplitStringsVisualizer;
