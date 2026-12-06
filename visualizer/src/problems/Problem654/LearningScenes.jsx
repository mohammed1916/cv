// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.

const SCENE_TEXT = {
  done: 'Every non-empty range has now produced its node, and each empty range returned null, so nothing else is added. The tree below is the result, and its level order is the answer.',
}

const CELL = {
  base: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 34, height: 34, padding: '0 6px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)' },
  outside: { opacity: 0.45 },
  range: { background: 'var(--surface-strong, var(--surface))', outline: '1px dashed var(--primary)' },
  root: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// The input row. Indices outside the current range are dimmed, the range is outlined, and the chosen maximum is filled.
function RangeStrip({ nums, frame }) {
  return <div aria-label="Input array with the current range" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-end', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const inside = index >= frame.lo && index <= frame.hi
      const style = { ...CELL.base, ...(inside ? CELL.range : CELL.outside), ...(index === frame.best ? CELL.root : {}) }
      return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <span style={style}>{value}</span>
        <small>{index}</small>
      </div>
    })}
  </div>
}

// Placed nodes in the order they were created, indented by depth. This is the tree built so far.
function PlacedTree({ frames, upTo }) {
  const placed = frames.slice(0, upTo + 1).filter(frame => frame.phase === 'range')
  if (!placed.length) return <p>No node has been placed yet.</p>
  return <ul aria-label="Nodes placed so far" style={{ listStyle: 'none', paddingLeft: 0, margin: '8px 0' }}>
    {placed.map((frame, index) => <li key={index} style={{ paddingLeft: frame.depth * 18 }}>
      <span style={{ ...CELL.base, ...(frame.depth === 0 ? CELL.root : {}), minWidth: 28, height: 26 }}>{frame.value}</span>
      <small> range {frame.lo}…{frame.hi}</small>
    </li>)}
  </ul>
}

// The explanation for one range: what the maximum is, and which parts recurse next.
function rangeNarration(frame) {
  const { lo, hi, best, value, depth } = frame
  if (lo === hi) return `Depth ${depth}. Only index ${lo} is left, so its value ${value} becomes a leaf with no children.`
  if (best === lo) return `Depth ${depth}. The left edge ${value} is the largest in this range, so the left part is empty and the right part ${lo + 1}…${hi} recurses.`
  const leftPart = best - 1 >= lo ? `${lo}…${best - 1}` : 'empty'
  const rightPart = best + 1 <= hi ? `${best + 1}…${hi}` : 'empty'
  return `Depth ${depth}. The largest value ${value} sits at index ${best}. Its left part (${leftPart}) and right part (${rightPart}) recurse next, and this node sits above both.`
}

export default function LearningScenes({ scene, run }) {
  if (!run) return <p>Run the input to see this scene.</p>
  const { frames } = run
  const nums = run.input

  if (scene.id === 'range') {
    const rangeFrames = frames.filter(frame => frame.phase === 'range')
    if (!rangeFrames.length) return <p>This step does not run for the current input.</p>
    return <ol>{rangeFrames.map((frame, index) => <li key={index}>
      <RangeStrip nums={nums} frame={frame} />
      <p>{rangeNarration(frame)}</p>
      <PlacedTree frames={frames} upTo={frames.indexOf(frame)} />
    </li>)}</ol>
  }

  if (scene.id === 'done') {
    const last = frames[frames.length - 1]
    return <>
      <p>{SCENE_TEXT.done}</p>
      <PlacedTree frames={frames} upTo={frames.length - 1} />
      <p>Level order for the current input: <output>{JSON.stringify(run.result)}</output></p>
      <p>{last.message}</p>
    </>
  }

  return <p>{SCENE_TEXT[scene.id] ?? ''}</p>
}

// One beat per range the recursion visits, then one for completion. Each beat keeps its trace frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'range') {
    return run.frames.filter(frame => frame.phase === 'range').map(frame => ({
      title: scene.title,
      narration: rangeNarration(frame),
      frame,
    }))
  }
  if (scene.id === 'done') {
    const frame = run.frames[run.frames.length - 1]
    return [{ title: scene.title, narration: SCENE_TEXT.done, frame }]
  }
  return []
}
