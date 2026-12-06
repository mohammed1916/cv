// Guided-story scenes for Contain Virus. Every picture is drawn from a frame of buildTrace,
// so the region labels, threatened cells, chosen region, wall total and spread match the solver.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json, so the ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are counting' },
  { id: 'intuition-greedy', title: 'Why the most dangerous region goes first' },
  { id: 'build-scan', title: 'Find and measure every region' },
  { id: 'build-choose', title: 'Pick the region that threatens the most' },
  { id: 'build-wall', title: 'Wall it off and add the cost' },
  { id: 'build-spread', title: 'The others spread overnight' },
  { id: 'done', title: 'Return the total walls' },
  { id: 'edge-walls-vs-threats', title: 'Walls count borders, not cells' },
  { id: 'edge-no-threat', title: 'A region with nowhere to spread' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'Picture a grid where 1 marks an infected cell and 0 a healthy one. Infected cells that touch by a side form a region. Every day we may build walls around exactly one region; afterwards every region that is still open infects each healthy cell beside it. A wall is placed on one shared side between an infected cell and a healthy cell. We want the total number of walls built until the infection can no longer spread.',
  'intuition-greedy': 'Reason first: the rule fixes the choice for us. Each day the region that would infect the most healthy cells tonight is the one we quarantine, so the simulation is deterministic. The answer counts walls, not cells, so for the chosen region we count every infected-to-healthy side, because two infected cells beside the same healthy cell each need their own wall. Walled cells are marked as contained and never act again.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-walls-vs-threats': { input: [[1, 0], [1, 1]], answer: 2 },
  'edge-no-threat': { input: [[1, 1], [1, 1]], answer: 0 },
}

const PHASE_BY_SCENE = {
  'build-scan': 'scan',
  'build-choose': 'choose',
  'build-wall': 'wall',
  'build-spread': 'spread',
  done: 'done',
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`

// For a spread frame, the region quarantined earlier that day (from the preceding wall frame).
function quarantinedBefore(frames, index) {
  for (let i = index - 1; i >= 0; i--) {
    if (frames[i].phase === 'wall') return frames[i].chosen
    if (frames[i].phase === 'scan') break
  }
  return -1
}

// Healthy cells infected during a spread frame: threats of every region except the quarantined one.
function newlyInfected(frame, quarantined) {
  const cells = []
  for (const region of frame.regions) if (region.id !== quarantined) cells.push(...(region.threatenedCells ?? []))
  return cells
}

// Narration for one frame, built only from fields the trace records.
function narrate(frame, frames, index) {
  switch (frame.phase) {
    case 'start':
      return 'Nothing has been walled yet, so the total starts at 0. Each day begins by finding the infected regions again, because yesterday\'s spread may have merged or grown them.'
    case 'scan': {
      const list = frame.regions.map(r => `region ${r.id} has ${plural(r.size, 'cell')}, threatens ${plural(r.threatened, 'healthy cell')} and would need ${plural(r.walls, 'wall')}`).join('; ')
      return `Day ${frame.day}: flood fills from each unvisited infected cell find ${plural(frame.regions.length, 'region')}. ${list}.`
    }
    case 'choose': {
      const best = frame.regions[frame.chosen]
      const others = frame.regions.filter(r => r.id !== frame.chosen).map(r => r.threatened)
      const runnerUp = others.length ? Math.max(...others) : 0
      if (!others.length) return `Day ${frame.day}: region ${frame.chosen} is the only open region and threatens ${plural(best.threatened, 'cell')}, so it is quarantined.`
      return runnerUp === best.threatened
        ? `Day ${frame.day}: region ${frame.chosen} threatens ${plural(best.threatened, 'cell')}, tied with another region. The scan keeps the first one it found, so region ${frame.chosen} is quarantined.`
        : `Day ${frame.day}: region ${frame.chosen} threatens ${plural(best.threatened, 'cell')}, more than the next largest threat of ${runnerUp}. Leaving it open would do the most damage, so it is quarantined.`
    }
    case 'wall': {
      const best = frame.regions[frame.chosen]
      const extra = best.walls > best.threatened ? ` That is more than its ${plural(best.threatened, 'threatened cell')}, because some healthy cells border it on more than one side.` : ''
      return `Region ${frame.chosen} needs ${plural(best.walls, 'wall')}, one per side it shares with a healthy cell.${extra} The total rises to ${frame.total}, and its cells turn contained so they never spread again.`
    }
    case 'spread': {
      const q = quarantinedBefore(frames, index)
      const open = frame.regions.filter(r => r.id !== q)
      const infected = new Set(newlyInfected(frame, q).map(([r, c]) => `${r},${c}`)).size
      if (!open.length) return `No other region was open on day ${frame.day}, so nothing spreads tonight.`
      return `${open.length === 1 ? 'Region' : 'Regions'} ${open.map(r => r.id).join(', ')} ${open.length === 1 ? 'was' : 'were'} left open, so tonight they infect ${plural(infected, 'healthy cell')} (outlined). Tomorrow the regions are found again from scratch.`
    }
    case 'done':
      return frame.regions.length
        ? `On day ${frame.day} every remaining region threatens no healthy cell, so walls would no longer save anything. The answer is the total built: ${frame.total}.`
        : `On day ${frame.day} no open infected region is left. The answer is the total built: ${frame.total}.`
    default:
      return frame.message
  }
}

function toBeats(frames, keep, title) {
  const beats = []
  frames.forEach((frame, index) => {
    if (!keep(frame)) return
    const quarantined = frame.phase === 'spread' ? quarantinedBefore(frames, index) : -1
    beats.push({ title, narration: narrate(frame, frames, index), frame, spreadCells: frame.phase === 'spread' ? newlyInfected(frame, quarantined) : [] })
  })
  return beats
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return toBeats(trace.frames, () => true, title).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  if (!run?.input) return []
  const phase = PHASE_BY_SCENE[id]
  if (phase) return toBeats(frames, f => f.phase === phase, title)
  // Unknown scene id: show the whole run so the scene is never empty.
  return toBeats(frames, () => true, title)
}

const REGION_COLORS = ['#dc2626', '#c2410c', '#be185d', '#9333ea', '#b91c1c', '#a16207', '#7c2d12', '#db2777']

function GridPicture({ frame, spreadCells }) {
  const grid = frame.grid
  const rows = grid.length
  const cols = grid[0].length
  const size = Math.max(14, Math.min(36, Math.floor(360 / Math.max(rows, cols))))
  const chosen = frame.chosen >= 0 ? frame.regions[frame.chosen] : null
  const threatened = new Set((chosen?.threatenedCells ?? []).map(([r, c]) => r * cols + c))
  const spread = new Set(spreadCells.map(([r, c]) => r * cols + c))
  const width = cols * size + 2
  const height = rows * size + 2
  return <svg role="img" aria-label="Grid of healthy, infected and contained cells with region labels" width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: '100%' }}>
    {grid.map((row, r) => row.map((value, c) => {
      const key = r * cols + c
      const region = frame.regionOf && value === 1 ? frame.regionOf[r][c] : -1
      const isChosen = region >= 0 && region === frame.chosen
      const fill = value === 2 ? '#475569' : isChosen ? '#f59e0b' : value === 1 ? REGION_COLORS[Math.max(0, region) % REGION_COLORS.length] : '#e2e8f0'
      const outline = spread.has(key) ? '#16a34a' : threatened.has(key) ? '#f59e0b' : 'rgba(0,0,0,0.25)'
      const strong = spread.has(key) || threatened.has(key)
      return <g key={key}>
        <rect x={1 + c * size} y={1 + r * size} width={size} height={size} fill={fill} stroke={outline} strokeWidth={strong ? 3 : 1} />
        {region >= 0 && size >= 20 && <text x={1 + c * size + size / 2} y={1 + r * size + size / 2 + 4} textAnchor="middle" fontSize="11" fill="#fff">{region}</text>}
        {value === 2 && size >= 20 && <text x={1 + c * size + size / 2} y={1 + r * size + size / 2 + 4} textAnchor="middle" fontSize="11" fill="#fff">W</text>}
      </g>
    }))}
  </svg>
}

function BeatView({ beat }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <GridPicture frame={frame} spreadCells={beat.spreadCells ?? []} />
    <p>
      Day {frame.day}; regions (threatened / walls): {frame.regions.length ? frame.regions.map(r => `#${r.id}: ${r.threatened}/${r.walls}`).join(', ') : 'none'}; total walls <output>{frame.total}</output>
    </p>
    <p style={{ fontSize: '0.85em' }}>Grey cells marked W are contained. An amber outline marks a cell the chosen region threatens; a green outline marks a cell infected tonight.</p>
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored grid so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} />)}</ol>
  </>
}
