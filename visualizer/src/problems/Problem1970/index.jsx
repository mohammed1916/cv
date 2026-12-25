import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1970',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with row, col and cells (1-based), e.g. {"row":2,"col":2,"cells":[[1,1],[2,1],[1,2],[2,2]]}',
  url: 'https://leetcode.com/problems/last-day-where-you-can-still-cross/',
  complexity: 'O(log n) probes, each a breadth-first search over the grid: O(R·C·log n) in total.',
  question: "Find the last day on which land still connects the top and bottom of a grid when cells are flooded one per day.",
  approaches: [
    { name: "Binary search with BFS", intuition: "Binary search the day, and check each candidate with a breadth-first search over land cells.", time: "O(RC log(RC))", space: "O(RC)" },
  ],
  examples: [
    { label: 'Top row floods first', input: '{"row":3,"col":2,"cells":[[1,1],[1,2],[3,2]]}' },
    { label: 'Three by three', input: '{"row":3,"col":3,"cells":[[2,2],[2,1],[2,3]]}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
      const { row, col } = run.input
      const water = new Set(step.water.map(([r, c]) => `${r},${c}`))
      const reached = new Set((step.reached || []).map(([r, c]) => `${r},${c}`))
      return <>
        <AnswerRangeBar title="Day search" min={0} max={run.input.cells.length} low={step.lo} high={step.hi} probe={step.mid} verdict={step.verdict} />
        <div aria-label="Grid on the probed day" style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${col}, 36px)`, gap: 3 }}>
          {Array.from({ length: row * col }, (_, k) => {
            const r = Math.floor(k / col) + 1, c = (k % col) + 1
            const isWater = water.has(`${r},${c}`)
            const isReached = reached.has(`${r - 1},${c - 1}`)
            return <div key={k} style={{ height: 36, display: 'grid', placeItems: 'center', borderRadius: 4, border: '1px solid var(--border)', background: isWater ? 'color-mix(in srgb, var(--text) 45%, var(--surface2))' : isReached ? 'color-mix(in srgb, var(--success, #16a34a) 30%, var(--surface2))' : 'var(--surface2)', color: 'var(--text)' }}>{isWater ? 'W' : ''}</div>
          })}
        </div>
        <p>Dark cells are flooded. Green cells are land reachable from the top row on this day.</p>
        {step.result !== undefined && <output aria-label="Last day">Last day: {step.result}</output>}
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

export default function Problem1970Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
