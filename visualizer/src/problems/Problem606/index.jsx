import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import authoredExamples0 from '../../config/examples/tree--606.js'
import { definitions } from '../families/treeStories/definitions'
import TreeStringVisual from './TreeStringVisual'
import edgeCaseData from './edgeCaseData.json'
import { meta } from './meta'
import { parseInput, buildTrace, code, python, phases } from './algorithm'

const base = definitions[606]
const definition = {
  number: '606',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: base.inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity: base.complexity,
  question: base.goal,
  approaches: [
    { name: 'Recursive preorder with bracket rules', intuition: base.strategy, time: 'O(n)', space: 'O(h)' },
  ],
  examples: authoredExamples0,
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <TreeStringVisual run={run} step={step} />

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

export default function Problem606Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>Preorder visits the node first, so its value is written before any bracket. Each child group is then written in order, and an empty left group is kept only when a right child exists.</p>
      </>}
    />
  )
}
