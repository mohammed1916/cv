// Guided-story scenes for Problem 502 (IPO). Every picture is drawn from the trace frames of the run
// the walkthrough uses, so each scene matches the pseudocode line it narrates.
import { sortedProjects, buildTrace, parseInput } from './algorithm.js'

// Scene ids in story order. The guide that lists them is wired separately.
export const LEARNING_SCENES = [
  { id: 'ipo-input-output', title: 'Input and output' },
  { id: 'ipo-goal', title: 'Expected answer' },
  { id: 'ipo-greedy-choice', title: 'Why the largest profit is safe' },
  { id: 'ipo-sort', title: 'Sort by capital' },
  { id: 'ipo-round', title: 'Start a round' },
  { id: 'ipo-admit', title: 'Admit affordable projects' },
  { id: 'ipo-stop', title: 'Nothing affordable' },
  { id: 'ipo-pick', title: 'Pick the largest profit' },
  { id: 'ipo-grow', title: 'Capital grows' },
  { id: 'ipo-done', title: 'Final capital' },
]

// Authored input for scenes whose point is a rare branch. It is our own example, not a statement sample.
export const STOP_INPUT = '{"k":3,"w":0,"profits":[5,7],"capital":[2,3]}'

const SCENE_TEXT = {
  'ipo-input-output': 'The input is an object with k, w, profits and capital. The output is the final capital after at most k projects are started.',
  'ipo-goal': 'Each project needs a minimum capital and adds its profit to the capital once it is started. The goal is the largest capital that can be reached with at most k picks.',
  'ipo-greedy-choice': 'Among the affordable projects, the largest profit is always safe to take. Capital never goes down, so a project that is affordable now stays affordable later.',
  'ipo-sort': 'The projects are sorted by the capital they need, smallest first. Then the affordable ones always form the front of the list, so one pointer moves forward through it.',
  'ipo-round': 'Each round allows one more pick, and it starts with the capital held so far. Capital is the only thing that unlocks new projects.',
  'ipo-admit': 'The next project in capital order is compared with the current capital. If its capital fits, its profit joins the pool and the pointer moves on.',
  'ipo-stop': 'No unvisited project fits the capital, and the pool is empty. Capital cannot change without a pick, so no later round can help.',
  'ipo-pick': 'The pool is ordered by profit, so its first entry is the best affordable choice. That profit is taken out of the pool.',
  'ipo-grow': 'The picked profit is added to the capital. Projects that needed more capital may now become affordable in the next round.',
  'ipo-done': 'The search ends when all allowed rounds have run or when nothing is affordable. The capital at that point is the answer.',
}

// Which trace phase drives each scene. Scenes without a phase only show text and the starting state.
const SCENE_PHASE = {
  'ipo-sort': 'init',
  'ipo-round': 'round',
  'ipo-admit': 'admit',
  'ipo-stop': 'no_project',
  'ipo-pick': 'pick',
  'ipo-grow': 'grow',
  'ipo-done': 'done',
}

const CHIP = {
  base: { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 74, padding: '5px 8px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: 12, gap: 2 },
  admitted: { background: 'var(--surface)', color: 'var(--text)', borderColor: '#16a34a' },
  affordable: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  locked: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
  pool: { background: 'var(--surface)', color: 'var(--text)', borderColor: '#8b5cf6' },
  poolTop: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// Projects in capital order. A project is admitted once the pointer has passed it, affordable if its capital fits.
function ProjectChips({ projects, capital, admitted }) {
  return <div aria-label="Projects sorted by capital" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0' }}>
    {projects.map((project, index) => {
      const state = index < admitted ? 'admitted' : project.capital <= capital ? 'affordable' : 'locked'
      return <span key={index} style={{ ...CHIP.base, ...CHIP[state] }}>
        <span>c={project.capital}</span>
        <span>p={project.profit}</span>
        <small style={{ fontSize: '0.75em' }}>{state}</small>
      </span>
    })}
  </div>
}

// The pool of admitted profits, largest first. Its first entry is the one the next pick takes.
function PoolChips({ values }) {
  if (!values?.length) return <p><em>The pool is empty.</em></p>
  return <div aria-label="Pool of profits" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0' }}>
    {values.map((value, index) => <span key={index} style={{ ...CHIP.base, ...(index === 0 ? CHIP.poolTop : CHIP.pool) }}>{value}</span>)}
  </div>
}

// Replays the frames of one run into beats. Each beat keeps the frame and the input it came from.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = SCENE_PHASE[scene.id]
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  if (!phase) return [{ title: scene.title, narration: text, frame: null, input: run.input }]
  let frames = run.frames.filter(frame => frame.phase === phase)
  let input = run.input
  if (!frames.length) {
    const sample = buildTrace(parseInput(STOP_INPUT))
    frames = sample.frames.filter(frame => frame.phase === phase)
    input = sample.input
  }
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame, input }))
}

// Draws the state for one beat. Scenes without a frame show the starting state of the run.
export default function LearningScenes({ scene, beat, run }) {
  const input = beat?.input ?? run?.input
  if (!input) return null
  const projects = sortedProjects(input)
  const frame = beat?.frame ?? null
  const capital = frame ? frame.w : input.w
  const admitted = frame ? frame.admitted : 0
  const compare = frame?.compare
  const before = frame && frame.picked !== null && frame.phase === 'grow' ? frame.w - frame.picked : null

  return <section aria-label={scene.title} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    <p><strong>Capital now: <output>{capital}</output></strong>{frame ? ` · round ${frame.round} of ${input.k}` : ` · at most ${input.k} picks`}</p>
    <ProjectChips projects={projects} capital={capital} admitted={admitted} />
    {frame && (frame.phase === 'admit' || frame.phase === 'pick' || frame.phase === 'grow' || frame.phase === 'no_project' || frame.phase === 'done') && <PoolChips values={frame.available} />}
    {compare && <p aria-label="Comparison">
      {compare.left.label} <output>{compare.left.value}</output> {compare.op} {compare.right.label.toLowerCase()} <output>{compare.right.value}</output>. {compare.verdict}
    </p>}
    {frame?.phase === 'pick' && <p>Picked profit: <output>{frame.picked}</output></p>}
    {before !== null && <p>Capital: {before} + {frame.picked} = <output>{frame.w}</output></p>}
    {frame?.phase === 'done' && <p>Final capital: <output>{frame.w}</output></p>}
  </section>
}
