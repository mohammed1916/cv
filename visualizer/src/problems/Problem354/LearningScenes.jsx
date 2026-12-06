// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Scene ids are the ones used by getLearningSteps below; storyGuide.json must list them in its guided stages.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-sort': frame => frame.phase === 'sorted',
  'impl-take': frame => frame.phase === 'process' && frame.activeLine === 5,
  'impl-search': frame => frame.phase === 'search',
  'impl-append': frame => frame.phase === 'append',
  'impl-replace': frame => frame.phase === 'replace',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty tails list. Nothing has been placed yet, and an empty input returns 0.',
  'impl-sort': 'Sort the envelopes by width ascending, and by height descending when widths tie. Equal widths then appear in decreasing height, so they cannot form a chain.',
  'impl-take': 'Take the next envelope in sorted order and read its height. This height is the value we place into tails.',
  'impl-search': 'Binary search narrows the window [left, right) of tails. The middle tail decides which half still holds the first tail that is not smaller than the height.',
  'impl-append': 'No tail is at least the height, so the height becomes a new last entry in tails and the longest chain grows by one.',
  'impl-replace': 'The first tail that is at least the height is replaced. A chain of that length can now end at a smaller height, which leaves more room for later envelopes.',
  'impl-done': 'Every envelope has been placed. The length of tails is the length of the longest strictly nesting chain.',
}

const SCENE_TEXT = {
  'input-output': 'The input is a list of envelopes, each a width and a height. The output is the largest number of envelopes that can be nested, where each envelope fits inside the next only when both its width and its height are strictly smaller.',
  'sorted-order': 'Sorting first puts the envelopes in a line where width never decreases. Within one width the heights are in decreasing order. After sorting, the task reduces to finding the longest run of strictly increasing heights.',
  'intuition-tie-order': 'Two envelopes with the same width can never nest, because neither is strictly narrower. Sorting heights in decreasing order for equal widths means a height chain can never use two of them.',
  'intuition-tails-meaning': 'The tails list keeps, for each chain length, the smallest height that can end such a chain. A smaller ending height is always at least as good for future envelopes, so only the smallest one needs to be kept.',
  'expected-answer': 'The answer is the number of entries in tails once every envelope has been placed. The chain itself is recovered from the predecessor links.',
}

const sizeLabel = n => `${n} envelope${n === 1 ? '' : 's'}`

// One beat per matching frame for implementation scenes, one narrated beat for the rest.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const panel = { display: 'flex', flexDirection: 'column', gap: 10 }
const chip = { padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: 12, background: 'var(--surface)', color: 'var(--text)' }
const hotChip = { ...chip, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

// Envelopes in sorted order. The frame's sorted list is the same list the solver sorts.
function SortedList({ frame, highlight = null }) {
  return <div aria-label="Sorted envelopes" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {frame.sorted.map((entry, pos) => {
      const tie = pos > 0 && frame.sorted[pos - 1].w === entry.w
      const hot = highlight === pos
      return <span key={pos} style={hot ? hotChip : { ...chip, borderStyle: tie ? 'dashed' : 'solid' }}>
        [{pos}] ({entry.w},{entry.h}){tie ? ' same width' : ''}
      </span>
    })}
  </div>
}

// tails drawn as boxes. The binary-search window and the middle probe are outlined when given.
function TailsStrip({ frame }) {
  if (!frame.tails.length) return <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>tails is empty</span>
  return <div aria-label="Tails" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'flex-end' }}>
    {frame.tails.map((entry, k) => {
      const inWindow = frame.left !== null && k >= frame.left && k < frame.right
      const probe = frame.mid === k
      return <div key={k} style={{
        minWidth: 52, padding: '6px 8px', borderRadius: 6, textAlign: 'center', fontSize: 12, fontWeight: 600,
        border: `2px solid ${probe ? '#f59e0b' : inWindow ? '#3b82f6' : 'var(--border)'}`,
        background: inWindow ? '#dbeafe' : 'var(--surface)', color: inWindow ? '#1e3a8a' : 'var(--text)',
      }}>
        <div>{entry.h}</div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>length {k + 1}</div>
      </div>
    })}
  </div>
}

// Scatter of the sorted envelopes: x is width, y is height, the current envelope is orange.
function Scatter({ frame }) {
  const pts = frame.sorted
  const maxW = Math.max(1, ...pts.map(p => p.w))
  const maxH = Math.max(1, ...pts.map(p => p.h))
  const W = 320, H = 180, pad = 24
  const x = w => pad + (w / (maxW + 1)) * (W - pad * 2)
  const y = h => H - pad - (h / (maxH + 1)) * (H - pad * 2)
  const chainSet = new Set(frame.chain)
  return <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Envelope scatter plot" style={{ width: '100%', maxWidth: W, background: 'var(--surface2)', borderRadius: 6 }}>
    <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="var(--border)" />
    <line x1={pad} y1={pad} x2={pad} y2={H - pad} stroke="var(--border)" />
    {pts.map((p, pos) => {
      const current = frame.currentIdx === pos
      const inChain = chainSet.has(pos)
      return <g key={pos}>
        <circle cx={x(p.w)} cy={y(p.h)} r={current ? 7 : 5} fill={current ? '#f59e0b' : inChain ? '#16a34a' : '#60a5fa'} />
        <text x={x(p.w) + 8} y={y(p.h) - 6} fontSize="10" fill="var(--text)">[{pos}] {p.w},{p.h}</text>
      </g>
    })}
  </svg>
}

function ChainList({ frame }) {
  if (!frame.chain.length) return <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>no chain yet</span>
  return <div aria-label="Nesting chain" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
    {frame.chain.map((pos, k) => <span key={pos} style={{ ...chip, background: '#dcfce7', color: '#15803d', fontWeight: 700 }}>
      {k > 0 ? '→ ' : ''}({frame.sorted[pos].w},{frame.sorted[pos].h})
    </span>)}
  </div>
}

// The frame for the current beat is attached by getLearningSteps.
function beatFrame(step) {
  return step?.frame ?? null
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (!run) return <p>Enter an input to see this step.</p>

  if (id === 'input-output') return <div style={panel}>
    <p>{SCENE_TEXT[id]}</p>
    <p>This input has {sizeLabel(run.input.length)}:</p>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {run.input.map(([w, h], i) => <span key={i} style={chip}>({w},{h})</span>)}
    </div>
    <p>Result for this input: <output>{run.result}</output></p>
  </div>

  if (id === 'sorted-order') {
    const sortedFrame = run.frames.find(f => f.phase === 'sorted')
    return <div style={panel}>
      <p>{SCENE_TEXT[id]}</p>
      {sortedFrame && <SortedList frame={sortedFrame} />}
    </div>
  }

  if (id === 'intuition-tie-order') {
    const tied = [[3, 5], [3, 7]]
    const ordered = [...tied].sort((a, b) => a[0] - b[0] || b[1] - a[1])
    return <div style={panel}>
      <p>{SCENE_TEXT[id]}</p>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {ordered.map(([w, h], i) => <span key={i} style={chip}>({w},{h}) comes {i === 0 ? 'first' : 'second'}</span>)}
      </div>
      <p>Heights 7 then 5 cannot form a chain, because 5 is not larger than 7.</p>
    </div>
  }

  if (id === 'intuition-tails-meaning') {
    const frame = run.frames.at(-1)
    return <div style={panel}>
      <p>{SCENE_TEXT[id]}</p>
      <TailsStrip frame={frame} />
    </div>
  }

  if (id === 'expected-answer') {
    const last = run.frames.at(-1)
    return <div style={panel}>
      <p>{SCENE_TEXT[id]}</p>
      <ChainList frame={last} />
      <p>Length of the longest nesting chain: <output>{run.result}</output></p>
    </div>
  }

  if (IMPLEMENTATION_FILTERS[id]) {
    const frame = beatFrame(beat)
    if (!frame) return <p>This step does not run for the current input.</p>
    return <div style={panel}>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <p><small>{frame.message}</small></p>
      <Scatter frame={frame} />
      <SortedList frame={frame} highlight={frame.currentIdx >= 0 ? frame.currentIdx : null} />
      <TailsStrip frame={frame} />
      {frame.compare && <p>{frame.compare.left.label} = {frame.compare.left.value}, {frame.compare.right.label} = {frame.compare.right.value}. {frame.compare.verdict}</p>}
      {id === 'impl-done' && <ChainList frame={frame} />}
    </div>
  }

  return <p>{scene.title}</p>
}
