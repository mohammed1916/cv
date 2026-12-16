import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases, ringCells } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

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

export default function Problem1914Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => {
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
    }}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
