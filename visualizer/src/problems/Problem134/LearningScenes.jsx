// Guided-story scenes for Gas Station. Every picture is drawn from the same run the walkthrough uses.
// Scenes follow the code lines of the solver: setup, feasibility check, the station loop, the deficit reset and the result.

const SCENES = [
  { id: 'scene-setup', title: 'Setup', lines: [1, 2, 3] },
  { id: 'scene-station-loop', title: 'Walk the circle', lines: [4, 5, 6] },
  { id: 'scene-deficit', title: 'Tank runs dry', lines: [7, 8, 9] },
  { id: 'scene-result', title: 'Return the answer', lines: [10] },
]

export const SCENE_IDS = SCENES.map(scene => scene.id)

const SCENE_TEXT = {
  'scene-setup': 'The function first compares the total fuel with the total cost. If the total fuel is smaller, no start can finish the lap. Otherwise the running totals start at zero.',
  'scene-station-loop': 'Each station adds its fuel and subtracts the cost of the next road. The running total for the whole lap and the tank for the current candidate both change by the same net amount.',
  'scene-deficit': 'When the tank for the current candidate drops below zero, that candidate cannot reach the next station. Every station up to this one fails from that start, so the candidate moves to the next station and the tank restarts at zero.',
  'scene-result': 'After the single pass, the total balance decides the answer. A non-negative total means the last candidate works, so it is returned. A negative total means no start works, so -1 is returned.',
}

// Scene steps: one step per trace frame that runs on one of the scene's code lines.
export function getLearningSteps({ scene, run }) {
  if (!run?.frames) return []
  const definition = SCENES.find(item => item.id === scene.id)
  if (!definition) return []
  return run.frames
    .filter(frame => definition.lines.includes(frame.activeLine))
    .map(frame => ({
      title: scene.title,
      narration: `${frame.why ?? SCENE_TEXT[scene.id]} ${frame.message ?? ''}`.trim(),
      frame,
    }))
}

function StationRing({ run, frame }) {
  const states = frame.stationStates ?? []
  return <div aria-label="Stations" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {states.map(state => {
      const current = state.isCurrent
      const candidate = state.isCandidate
      const deficit = state.isDeficit
      const background = deficit ? 'var(--danger, #b91c1c)' : current ? 'var(--primary)' : 'var(--surface)'
      const color = current || deficit ? 'var(--on-primary, #fff)' : 'var(--text)'
      return <div key={state.index} style={{
        minWidth: 74, padding: '6px 8px', borderRadius: 8, fontFamily: 'monospace', textAlign: 'center',
        border: candidate ? '2px solid var(--primary)' : '1px solid var(--border)', background, color,
      }}>
        <div style={{ fontWeight: 700 }}>Station {state.index}</div>
        <div>gas {state.gas}</div>
        <div>cost {state.cost}</div>
        <div>net {state.net >= 0 ? '+' : ''}{state.net}</div>
        {candidate && <small>candidate</small>}
        {current && <small> / car here</small>}
      </div>
    })}
  </div>
}

function TankGauge({ run, frame }) {
  const peak = Math.max(1, ...run.gas, ...run.frames.map(item => Math.abs(item.currTank ?? 0)))
  const width = Math.min(100, (Math.max(0, frame.currTank) / peak) * 100)
  return <div aria-label="Tank" style={{ margin: '8px 0', fontFamily: 'monospace' }}>
    <div>curr_tank = {frame.currTank}, total_tank = {frame.totalTank}</div>
    <div style={{ height: 12, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)' }}>
      <div style={{ height: '100%', width: `${width}%`, borderRadius: 6, background: 'var(--primary)' }} />
    </div>
  </div>
}

function Compare({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} = {compare.left.value} {compare.op} {compare.right.label} = {compare.right.value}. {compare.verdict}
  </p>
}

export default function LearningScenes({ scene, run }) {
  if (!run?.frames) return <p>Run the trace to see this step.</p>
  const steps = getLearningSteps({ scene, run })
  if (!steps.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <ol>{steps.map((step, index) => <li key={index}>
      <p>{step.frame.message}</p>
      <StationRing run={run} frame={step.frame} />
      <TankGauge run={run} frame={step.frame} />
      <Compare compare={step.frame.compare} />
    </li>)}</ol>
  </>
}
