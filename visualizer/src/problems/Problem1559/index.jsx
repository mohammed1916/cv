import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import DisjointSetView from '../../components/shared/DisjointSetView'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Every cell begins as its own set.' },
    { id: 'join', label: 'Join', description: 'Merge two neighbouring cells with the same letter.' },
    { id: 'cycle', label: 'Cycle', description: 'The two cells were already connected, so a loop exists.' },
    { id: 'done', label: 'Complete', description: 'Report whether a cycle was found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Grid of lowercase letters as JSON, e.g. {"grid": ["aaaa","aba"]}',
  url: 'https://leetcode.com/problems/detect-cycles-in-2d-grid/',
  complexity: 'O(m * n * alpha) time with union by size and path halving. The visualization caps the grid at 6 by 6.',
  question: "Detect whether a grid contains a cycle of same-letter cells.",
  approaches: [
    { name: "Union-find with cycle check", intuition: "Merge neighbouring cells with the same letter; joining two already-joined cells closes a cycle.", time: "O(m * n * alpha)", space: "O(m * n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"grid": ["aaaa","abba","abba","aaaa"]}' },
    { label: 'Example 2', input: '{"grid": ["abb","bzb","bba"]}' },
    { label: 'Single cell', input: '{"grid":["a"]}' },
    { label: 'Uniform grid', input: '{"grid":["aa","aa"]}' },
    { label: 'Largest: 6 by 6', input: '{"grid":["abcabc","bcabca","cabcab","abcabc","bcabca","cabcab"]}' },
    { label: 'Long run: 6 by 6 letters', input: '{"grid":["cacbca","acaabb","cbcbab","aacaaa","cacbac","caacbc"]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const cols = run.input.grid[0].length
    const names = run.input.grid.flatMap((row, r) => [...row].map((_, c) => `(${r},${c})`))
    const letters = run.input.grid.map(row => [...row])
    const highlighted = step.pair ? step.pair.map(i => ({ row: Math.floor(i / cols), col: i % cols })) : []
    return <>
      <MatrixGrid matrix={letters} label="Letters" highlightedCells={highlighted} />
      <DisjointSetView parent={step.parent} size={step.size} labels={names} />
      <output aria-label="Step result">{step.message}</output>
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DetectCyclesGrid() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => (
    <>
      <p>Two neighbouring cells that already belong to one set are linked by a second route of equal letters, and that route plus the new edge forms a cycle.</p>
      <p>Joining neighbours only when they hold the same letter keeps each set a connected region of one letter, so the first closing join decides the answer.</p>
    </>
  )} />
}
