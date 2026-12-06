import { edgeRun, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// The track drawn as a ring. Sectors are placed clockwise, each shows its visit count, the current segment's entered
// sectors are tinted, its from and to rounds are marked, and the answer is outlined.
function TrackRing({ run, visits, answer = [], entered = [], segment = null }) {
  const n = run.input.n;
  const top = Math.max(0, ...visits);
  const size = 280, c = size / 2, R = 100, box = 34;
  const pos = sector => {
    const angle = -Math.PI / 2 + ((sector - 1) / n) * 2 * Math.PI;
    return { x: c + R * Math.cos(angle), y: c + R * Math.sin(angle) };
  };
  const role = sector => {
    if (segment && sector === segment.from) return 'from';
    if (segment && sector === segment.to) return 'to';
    if (run.input.rounds[0] === sector) return 'start';
    if (run.input.rounds.at(-1) === sector) return 'finish';
    return '';
  };
  return <svg role="img" aria-label="Circular track with visit counts" viewBox={`0 0 ${size} ${size}`} width="100%" style={{ maxWidth: size, display: 'block', margin: '8px 0' }}>
    <circle cx={c} cy={c} r={R} fill="none" stroke="var(--border)" strokeWidth={2} />
    {Array.from({ length: n }, (_, i) => {
      const sector = i + 1;
      const { x, y } = pos(sector);
      const chosen = answer.includes(sector);
      const tinted = entered.includes(sector);
      const tag = role(sector);
      const fill = tinted ? 'color-mix(in srgb, var(--primary) 22%, var(--surface))' : 'var(--surface)';
      return <g key={sector} data-sector={sector} data-role={tag}>
        <rect x={x - box / 2} y={y - box / 2} width={box} height={box} rx={6} fill={fill}
          stroke={chosen ? 'var(--primary)' : 'var(--border)'} strokeWidth={chosen ? 3 : 1} />
        <text x={x} y={y - 2} textAnchor="middle" fontSize={12} fontFamily="monospace" fill="var(--text)" fontWeight={tag ? 700 : 400}>{sector}</text>
        <text x={x} y={y + 11} textAnchor="middle" fontSize={10} fontFamily="monospace" fill="var(--text-dim)">
          {visits[i]}{visits[i] === top && top > 0 ? ' max' : ''}
        </text>
        {tag && <text x={x} y={y - box / 2 - 4} textAnchor="middle" fontSize={10} fill="var(--primary)">{tag}</text>}
      </g>;
    })}
  </svg>;
}

// The visit table as text, so the counts are readable without the picture.
function VisitList({ visits }) {
  return <small style={{ fontFamily: 'monospace', color: 'var(--text-dim)' }}>
    {visits.map((count, i) => `${i + 1}:${count}`).join('  ')}
  </small>;
}

// Each scene reads from the same trace the walkthrough uses, except edge scenes, which use their own fixed input.
export default function LearningScenes({ scene, run: liveRun, beat }) {
  const run = beat?.run ?? edgeRun(scene.id) ?? liveRun;
  if (!run) return null;
  const frame = beat?.step;
  if (scene.id.startsWith('trace-')) {
    const visits = frame?.snapshot.visits ?? run.frames[0].snapshot.visits;
    return <>
      <p role="status">{frame?.message ?? 'Nothing to show for this step.'}</p>
      <TrackRing run={run} visits={visits} answer={frame?.snapshot.answer ?? []} entered={frame?.snapshot.segment?.entered ?? []} segment={frame?.snapshot.segment ?? null} />
      <VisitList visits={visits} />
    </>;
  }
  const finalVisits = run.frames.at(-1).snapshot.visits;
  return <>
    <TrackRing run={run} visits={finalVisits} answer={run.result} />
    <VisitList visits={finalVisits} />
    <small style={{ color: 'var(--text-dim)' }}>Counts are the visits for this input. Outlined sectors form the answer.</small>
  </>;
}
