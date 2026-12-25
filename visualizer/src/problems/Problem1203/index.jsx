import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import storyguide from './storyguide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty answer.' },
    { id: 'assign', label: 'Groups', description: 'Give ungrouped items private group ids.' },
    { id: 'graph', label: 'Arrows', description: 'Build the item and group arrows.' },
    { id: 'items', label: 'Item order', description: 'Sort the items by their arrows.' },
    { id: 'groups', label: 'Group order', description: 'Sort the groups by their arrows.' },
    { id: 'rank', label: 'Rank', description: 'Number each group by its position in the group order.' },
    { id: 'merge', label: 'Merge', description: 'Place items group by group, in item-sort order.' },
    { id: 'done', label: 'Complete', description: 'Report the answer.' },
    { id: 'fail', label: 'Cycle', description: 'A cycle means no valid order exists.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, m, group and before_items (JSON)',
  url: 'https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/',
  complexity: 'O(n log n + E) time and O(n + E) space, where E is the number of dependencies. The visualization caps n at 8.',
  question: 'Put all items in one line so that every before-arrow points right and each group stays in one run.',
  intuition: 'Sort the items by their dependencies and the groups by theirs, then place items by group rank. The stable sort keeps each group contiguous and in dependency order.',
  approaches: [
    { name: 'Two topological sorts and a stable merge', intuition: 'Sort groups by group-level dependencies, sort items by item-level dependencies, then sort items by their group rank.', time: 'O(n log n + E)', space: 'O(n + E)' },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":8,"m":2,"group":[-1,-1,1,0,0,1,0,-1],"before_items":[[],[6],[5],[6],[3,6],[],[],[]]}' },
    { label: 'Cycle', input: '{"n":8,"m":2,"group":[-1,-1,1,0,0,1,0,-1],"before_items":[[],[6],[5],[6],[3],[],[4],[]]}' },
    { label: 'Single item, one group', input: '{"n":1,"m":1,"group":[0],"before_items":[[]]}' },
    { label: 'No group ids, chain of dependencies', input: '{"n":3,"m":1,"group":[-1,-1,-1],"before_items":[[],[0],[1]]}' },
    { label: 'Long run: eight items in a chain', input: '{"n":8,"m":8,"group":[0,1,2,3,4,5,6,7],"before_items":[[],[0],[1],[2],[3],[4],[5],[6]]}' },
  ],
}

const COLORS = ['#0f766e', '#2563eb', '#b45309', '#7c3aed', '#be123c', '#4d7c0f', '#0e7490', '#a21caf']
const colorOf = g => COLORS[g % COLORS.length]
const CELL = 46, GAP = 14, LEFT = 16, BASE = 150

// One row of items. Arrows go from prerequisite to dependant; an arrow that points left is drawn red.
function LineView({ run, step }) {
  const { n, group: rawGroup, before_items: before } = run.input
  const order = [...step.answer, ...Array.from({ length: n }, (_, i) => i).filter(i => !step.answer.includes(i))]
  const pos = {}
  order.forEach((item, p) => { pos[item] = p })
  const x = p => LEFT + p * (CELL + GAP) + CELL / 2
  const width = LEFT * 2 + n * (CELL + GAP)
  const arcs = []
  before.forEach((list, i) => list.forEach(j => arcs.push({ from: j, to: i })))
  const placed = new Set(step.answer)
  const groupOf = item => step.group[item]
  return <section aria-label="Line of items" style={{ display: 'grid', gap: 8 }}>
    <svg viewBox={`0 0 ${width} ${BASE + 40}`} width="100%" style={{ maxWidth: width, overflow: 'visible' }} role="img" aria-label="Items in a line with dependency arrows">
      <defs>
        <marker id="arrow-ok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--text)" /></marker>
        <marker id="arrow-bad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#dc2626" /></marker>
      </defs>
      {arcs.map(({ from, to }, k) => {
        const a = pos[from], b = pos[to]
        const forward = a < b
        const x1 = x(a), x2 = x(b)
        const h = 20 + Math.min(Math.abs(b - a), 7) * 12
        const active = step.item === to || step.released === to || step.current === from
        return <path key={k} data-from={from} data-to={to} d={`M${x1} ${BASE - CELL / 2 - 2} Q${(x1 + x2) / 2} ${BASE - CELL / 2 - h} ${x2} ${BASE - CELL / 2 - 2}`}
          fill="none" stroke={forward ? (active ? 'var(--primary)' : 'var(--text-dim)') : '#dc2626'} strokeWidth={active ? 2.5 : 1.4}
          markerEnd={forward ? 'url(#arrow-ok)' : 'url(#arrow-bad)'} opacity={placed.size && !placed.has(from) && !placed.has(to) && step.answer.length ? 0.35 : 1} />
      })}
      {order.map((item, p) => {
        const isPlaced = placed.has(item)
        const current = step.item === item
        return <g key={item} data-item={item} data-group={groupOf(item)}>
          <rect x={x(p) - CELL / 2} y={BASE - CELL / 2} width={CELL} height={CELL} rx={8}
            fill={isPlaced ? colorOf(groupOf(item)) : 'var(--surface2)'} stroke={current ? 'var(--text)' : colorOf(groupOf(item))}
            strokeWidth={current ? 3 : 1.5} opacity={isPlaced ? 1 : 0.7} />
          <text x={x(p)} y={BASE + 5} textAnchor="middle" fill={isPlaced ? '#fff' : 'var(--text)'} fontFamily="monospace" fontSize="16">{item}</text>
          <text x={x(p)} y={BASE + CELL / 2 + 16} textAnchor="middle" fill="var(--text-dim)" fontSize="11">g{groupOf(item)}{rawGroup[item] === -1 ? '*' : ''}</text>
        </g>
      })}
    </svg>
    <small style={{ color: 'var(--text-dim)' }}>Each arrow points from a prerequisite to the item that needs it. g = group; * = no group in the input. Red arrows point left and break the rule.</small>
  </section>
}

function StageLists({ step }) {
  if (!step.stage) return null
  const label = step.stage === 'items' ? 'Item queue' : 'Group queue'
  return <div aria-label={label} style={{ display: 'grid', gap: 6 }}>
    <strong>{label}</strong>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      {(step.need ?? []).map((count, v) => <span key={v} data-node={v} style={{ fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: step.current === v ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : (step.ready ?? []).includes(v) ? 'var(--surface2)' : 'transparent', color: 'var(--text)' }}>
        {v}: waits {count}
      </span>)}
    </div>
  </div>
}

function ArrowsSummary({ run, step }) {
  if (!step.groupEdges && !step.edges) return null
  const edges = step.groupEdges ?? step.edges ?? []
  return <aside aria-label="Dependency arrows" style={{ fontFamily: 'monospace', color: 'var(--text-dim)' }}>
    {edges.length ? edges.map(([a, b], k) => <span key={k} style={{ marginRight: 10 }}>{a}→{b}</span>) : 'no arrows'}
  </aside>
}

export default function SortItemsByGroups() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps} renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ run, step }) => <div style={{ display: 'grid', gap: 12 }}>
    <LineView run={run} step={step} />
    <StageLists step={step} />
    <ArrowsSummary run={run} step={step} />
    {step.kind === 'fail' && <output aria-label="Result">No valid order: the arrows form a cycle.</output>}
  </div>} renderReasoning={({ step }) => <>
    <p><strong>{step.message}</strong></p>
    <p>{step.why}</p>
  </>} />
}
