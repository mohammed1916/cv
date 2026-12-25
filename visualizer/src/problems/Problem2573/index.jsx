import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with every index unassigned.' },
    { id: 'assign', label: 'Assign', description: 'Give a new letter to an index and every index it shares a prefix with.' },
    { id: 'verify', label: 'Verify', description: 'Rebuild the LCP table of the candidate word.' },
    { id: 'done', label: 'Result', description: 'Return the word, or an empty string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with lcp (a square matrix)',
  url: 'https://leetcode.com/problems/find-the-string-with-lcp/',
  complexity: 'O(n * n) time and space for the table. The visualization caps the matrix at 6 by 6.',
  question: "Given an LCP matrix, build a string that matches it or report that none exists.",
  approaches: [
    { name: "Greedy assignment then verify", intuition: "Assign letters greedily, then rebuild the LCP table and compare it with the input.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Word aba', input: '{"lcp":[[3,0,1],[0,2,0],[1,0,1]]}' },
    { label: 'Two pairs', input: '{"lcp":[[4,1,0,0],[1,3,0,0],[0,0,2,1],[0,0,1,1]]}' },
    { label: 'Impossible', input: '{"lcp":[[2,2],[2,2]]}' },
    { label: 'Single cell', input: '{"lcp":[[1]]}' },
    { label: 'Equal zeros', input: '{"lcp":[[0,0],[0,0]]}' },
    { label: 'Largest entries, size 6', input: '{"lcp":[[6,6,6,6,6,6],[6,6,6,6,6,6],[6,6,6,6,6,6],[6,6,6,6,6,6],[6,6,6,6,6,6],[6,6,6,6,6,6]]}' },
    { label: 'Long run: size 6', input: '{"lcp":[[2,2,3,5,3,1],[5,4,0,0,2,6],[2,1,1,0,1,2],[4,5,1,6,4,5],[4,1,6,5,0,2],[5,6,0,0,6,0]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <MatrixGrid label="LCP" matrix={run.input.lcp} activeCell={step.at >= 0 ? { row: step.at, col: step.at } : null}
      highlightedCells={run.input.lcp.flatMap((row, r) => row.map((_, c) => ({ r, c }))).filter(({ r, c }) => step.word[r] && step.word[r] === step.word[c]).map(({ r, c }) => ({ row: r, col: c }))} />
    <ol aria-label="Letters assigned to each index" style={{ display: 'flex', gap: 6, listStyle: 'none', padding: 0, color: 'var(--text)' }}>
      {step.word.map((c, i) => <li key={i} style={{ padding: '4px 8px', borderRadius: 6, background: i === step.at ? 'var(--primary)' : 'var(--surface2)' }}>[{i}] {c || '_'}</li>)}
    </ol>
    <output aria-label="Candidate word">{`word: ${step.word ? step.word.map(c => c || '_').join('') : ''}`}</output>
    <p role="status" style={{ color: 'var(--text)' }}>{step.message}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FindStringWithLcp() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>If lcp[i][j] is positive, the letters at i and j must be equal. Greedy gives every such group its own letter.</p>
    <p>A given matrix can still be wrong, so the candidate is checked by rebuilding its LCP table and comparing every cell.</p>
  </>} />
}
