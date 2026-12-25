import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import BuildTreeView from './BuildTreeView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2196',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON descriptions as [parent, child, isLeft], e.g. [[1,2,1],[1,3,0],[2,4,1]]',
  url: 'https://leetcode.com/problems/create-binary-tree-from-descriptions/',
  complexity: 'O(n) time and O(n) space for n descriptions. The page caps descriptions at 9 and values at 15.',
  question: "Build a binary tree from a list of parent, child, and left-or-right descriptions, and return its root.",
  approaches: [
    { name: "Node map and parentless root", intuition: "Create each node once in a map, attach children as described, and the root is the only node that never appears as a child.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three levels', input: '[[1,2,1],[1,3,0],[2,4,1]]' },
    { label: 'Single link', input: '[[5,6,0]]' },
    { label: 'Chain up', input: '[[3,1,1],[1,2,0]]' },
    { label: 'Long run: nine descriptions', input: '[[8,3,1],[8,10,0],[3,1,1],[3,2,0],[10,15,1],[15,12,0],[12,9,1],[9,4,0],[4,6,1]]' },
    { label: 'Two children of root', input: '[[7,3,1],[7,9,0]]' },
    { label: 'Right-leaning chain', input: '[[2,4,0],[4,6,0],[6,8,0]]' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <BuildTreeView run={run} step={step} />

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

export default function Problem2196Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>{definition.approaches?.[0]?.intuition}</p>
        </>
      )}
    />
  )
}
