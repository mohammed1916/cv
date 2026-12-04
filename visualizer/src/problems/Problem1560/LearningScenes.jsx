import { edgeRun, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Sectors around the track with their visit counts. Entered sectors of the current segment are tinted, and the answer is outlined.
function SectorRow({ run, visits, answer = [], entered = [] }) {
  const n = run.input.n;
  const top = Math.max(0, ...visits);
  return <div role="img" aria-label="Sectors around the track with visit counts" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {Array.from({ length: n }, (_, i) => {
      const sector = i + 1;
      const chosen = answer.includes(sector);
      return <div key={sector} data-sector={sector} style={{
        minWidth: 52, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)',
        border: `${chosen ? 2 : 1}px solid ${chosen ? 'var(--primary)' : 'var(--border)'}`,
        background: entered.includes(sector) ? 'color-mix(in srgb, var(--primary) 22%, var(--surface))' : 'transparent',
      }}><div>{sector}</div><small>{visits[i]}{visits[i] === top && top > 0 ? ' (max)' : ''}</small></div>;
    })}
  </div>;
}

// Each scene reads from the same trace the walkthrough uses, except edge scenes, which use their own fixed input.
export default function LearningScenes({ scene, run: liveRun, beat }) {
  const run = beat?.run ?? edgeRun(scene.id) ?? liveRun;
  if (!run) return null;
  const frame = beat?.step;
  if (scene.id.startsWith('trace-')) {
    return <>
      <p role="status">{frame?.message ?? 'Nothing to show for this step.'}</p>
      <SectorRow run={run} visits={frame?.snapshot.visits ?? run.frames[0].snapshot.visits} answer={frame?.snapshot.answer ?? []} entered={frame?.snapshot.segment?.entered ?? []} />
    </>;
  }
  const finalVisits = run.frames.at(-1).snapshot.visits;
  return <>
    <SectorRow run={run} visits={finalVisits} answer={run.result} />
    <small style={{ color: 'var(--text-dim)' }}>Counts are the visits for this input. Outlined sectors form the answer.</small>
  </>;
}
