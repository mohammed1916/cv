import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases, ringCells } from './algorithm'
import OverviewVisual from './OverviewVisual';

const LAYER_COLOURS = ['var(--primary)', 'var(--success)', 'var(--text-muted)']

const definition = {
  number: '1914',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with grid (even rows and columns) and k (e.g. {"grid":[[1,2],[3,4]],"k":1})',
  url: 'https://leetcode.com/problems/cyclically-rotating-a-grid/',
  complexity: 'O(m·n) time: each cell is moved once per layer pass, with k taken modulo the ring length.',
  question: "Rotate every layer of a grid counter-clockwise by a given number of steps, where each ring is treated as a cycle.",
  approaches: [
    { name: "Peel rings and rotate by modulo", intuition: "Split the grid into concentric rings, then rotate each ring by k modulo its length.", time: "O(m n)", space: "O(m n)" },
  ],
  examples: [
    { label: 'Smallest ring', input: '{"grid":[[7,3],[9,5]],"k":1}' },
    { label: 'Zero shift', input: '{"grid":[[2,8,6,4],[1,9,3,5]],"k":0}' },
    { label: 'Full turn of the outer ring', input: '{"grid":[[2,8,6,4],[1,9,3,5]],"k":8}' },
    { label: 'Very large k', input: '{"grid":[[2,8,6,4],[1,9,3,5]],"k":10}' },
    { label: 'Nested rings', input: '{"grid":[[3,14,9,6],[12,1,16,8],[4,11,5,15],[10,2,13,7]],"k":1}' },
    { label: 'Equal values', input: '{"grid":[[5,5],[5,5]],"k":3}' },
  ],
}

const renderVisual = ({ run, step }) => {
  const m = run.input.grid.length, n = run.input.grid[0].length
  const ringOf = new Map()
  for (let layer = 0; layer < Math.min(m, n) / 2; layer++) ringCells(m, n, layer).forEach(([r, c]) => ringOf.set(`${r},${c}`, layer))
  const active = new Set((step.cells || []).map(([r, c]) => `${r},${c}`))
  return <>
    <div aria-label="Grid" style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${n}, 52px)`, gap: 4 }}>
      {step.grid.flatMap((row, r) => row.map((v, c) => {
        const layer = ringOf.get(`${r},${c}`)
        const on = active.has(`${r},${c}`)
        return <div key={`${r}-${c}`} style={{ height: 46, display: 'grid', placeItems: 'center', borderRadius: 6, fontWeight: 600,
          border: on ? '2px solid var(--primary)' : '1px solid var(--border)',
          background: layer === undefined ? 'var(--surface2)' : `color-mix(in srgb, ${LAYER_COLOURS[layer % 3]} 16%, var(--surface2))`,
          color: 'var(--text)' }}>{v}</div>
      }))}
    </div>
    <p>Each colour is one layer (ring). Outlined cells are the ring being rotated in this step.</p>
    {step.shift !== null && step.layer >= 0 && <p>Shift for this ring: <strong>{step.shift}</strong></p>}
  </>
}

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

export default function Problem1914Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>Each ring is a cycle of border cells, and rings do not share cells, so each ring can be rotated on its own. Reading a ring into a snapshot before writing keeps every value from being overwritten.</p>
      <p>A ring of length L returns to its starting arrangement after L single steps, so a shift of k acts like k modulo L. A very large k is therefore as cheap as a small one.</p>
      <p>A 2 by 2 grid has one ring and no inner layer. An odd-sized grid cannot be split into whole rings, so the parser rejects it.</p>
      {step.message && <p>{step.message}</p>}
    </>}
  />
}
