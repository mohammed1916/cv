// Scenes for the guided story. Pictures use the real cake size, the cut lines and the frames of one run.
import { getLearningSteps, EXAMPLES } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

export { getLearningSteps }

const SEG_MIN = 14
const pct = (value, length) => `${(value / length) * 100}%`
const lengthOf = (run, axis) => (axis === 'vertical' ? run.input.w : run.input.h)

// The cake drawn to its real proportions. Horizontal cuts run across the height, vertical cuts down the width.
function Board({ h, w, horizontalCuts = [], verticalCuts = [], piece = null }) {
  const height = Math.min(260, Math.max(80, Math.round(240 * h / w)))
  return <figure aria-label={`Cake ${h} by ${w}`} style={{ margin: '8px 0' }}>
    <div style={{ position: 'relative', width: 240, height, border: '2px solid var(--border)', background: 'var(--surface)' }}>
      {piece && <div aria-label="Highlighted piece" style={{
        position: 'absolute', left: pct(piece.x0, w), top: pct(piece.y0, h),
        width: pct(piece.x1 - piece.x0, w), height: pct(piece.y1 - piece.y0, h), boxSizing: 'border-box',
        background: 'color-mix(in srgb, var(--primary) 35%, transparent)', border: '2px solid var(--primary)',
      }} />}
      {horizontalCuts.map(c => <div key={`h${c}`} style={{ position: 'absolute', left: 0, right: 0, top: pct(c, h), borderTop: '2px solid var(--text)' }} />)}
      {verticalCuts.map(c => <div key={`v${c}`} style={{ position: 'absolute', top: 0, bottom: 0, left: pct(c, w), borderLeft: '2px solid var(--text)' }} />)}
    </div>
    <figcaption>{h} by {w} cake. Lines are cuts; the shaded area is the largest piece when one is marked.</figcaption>
  </figure>
}

// One axis as a bar. Each segment is as wide as its gap, so a long gap is visibly a long piece.
function Strip({ label, points, best = -1, active = -1, measured = Infinity }) {
  return <div aria-label={`${label} strip`} style={{ margin: '8px 0' }}>
    <strong>{label}</strong>
    <div style={{ display: 'flex', height: 40, border: '1px solid var(--border)', borderRadius: 6, overflow: 'hidden', marginTop: 4 }}>
      {points.slice(0, -1).map((p, i) => {
        const gap = points[i + 1] - p;
        const hot = i === best;
        return <div key={i} title={`${p} to ${points[i + 1]}`} style={{
          flex: `${gap} 1 0px`, minWidth: SEG_MIN, fontFamily: 'monospace', fontSize: 12, overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center', borderLeft: '1px solid var(--border)',
          background: hot ? 'var(--primary)' : i < measured ? 'var(--surface)' : 'transparent',
          color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
          outline: i === active ? '2px solid var(--text)' : 'none', outlineOffset: -3,
        }}>{gap}</div>;
      })}
    </div>
  </div>;
}

// Cut positions as marks on a line of the cake's length, before any edges are added.
function Ticks({ label, length, marks }) {
  return <div aria-label={`${label} marks`} style={{ margin: '8px 0' }}>
    <strong>{label}</strong>
    <div style={{ position: 'relative', height: 46, marginTop: 4, borderBottom: '2px solid var(--border)' }}>
      {marks.map((value, i) => <span key={i} style={{ position: 'absolute', left: pct(value, length), bottom: 0, height: 22, borderLeft: '2px solid var(--primary)' }}>
        <span style={{ position: 'absolute', bottom: 24, left: 0, transform: 'translateX(-50%)', fontFamily: 'monospace', fontSize: 12 }}>{value}</span>
      </span>)}
    </div>
    {marks.length === 0 && <small>none</small>}
  </div>;
}

// Every unit cell of one axis. Thick borders are cuts; the highlighted cells are the widest uncut run.
function UnitCells({ points, length, best }) {
  if (length > 60) return <p>The cake is too long to draw one cell per unit, so the strip above shows the same runs.</p>;
  const cells = Array.from({ length }, (_, c) => points.findIndex((p, i) => i < points.length - 1 && p <= c && c < points[i + 1]));
  return <div aria-label="Unit cells" style={{ display: 'flex', margin: '8px 0' }}>
    {cells.map((seg, c) => <span key={c} style={{
      width: 22, height: 26, boxSizing: 'border-box',
      borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', borderRight: '1px solid var(--border)',
      borderLeft: c > 0 && points.includes(c) ? '3px solid var(--text)' : '1px solid var(--border)',
      background: seg === best ? 'var(--primary)' : 'var(--surface)',
    }} />)}
  </div>;
}

// Every pair of boundaries. A pair is clear only when no cut lies between its two boundaries.
function PairGrid({ points }) {
  return <table aria-label="Boundary pairs" style={{ borderCollapse: 'collapse', margin: '8px 0', fontFamily: 'monospace', fontSize: 12 }}>
    <tbody>
      {points.slice(0, -1).map((a, i) => <tr key={i}>
        {points.map((b, j) => {
          if (j <= i) return <td key={j} />;
          const clear = j === i + 1;
          return <td key={j} style={{
            border: '1px solid var(--border)', padding: '4px 6px', color: 'var(--text)',
            background: clear ? 'color-mix(in srgb, var(--primary) 30%, transparent)' : 'transparent',
          }}>{`${a}-${b} ${clear ? 'no cut inside' : 'cut inside'}`}</td>;
        })}
      </tr>)}
    </tbody>
  </table>;
}

// The two axis measurements of one trace: the sorted boundaries and the gaps per axis.
function axisSummary(run) {
  return ['horizontal', 'vertical'].map(axis => {
    const sort = run.frames.find(f => f.phase === 'sort' && f.snapshot.axis === axis);
    const gap = run.frames.filter(f => f.phase === 'gap' && f.snapshot.axis === axis).at(-1);
    return { axis, points: sort.snapshot.points, gaps: gap.snapshot.gaps, widest: Math.max(...gap.snapshot.gaps) };
  });
}

// The largest piece of the trace: the widest horizontal gap crossed with the widest vertical gap.
function bestPiece(run) {
  const [h, v] = axisSummary(run);
  const hi = h.gaps.indexOf(h.widest);
  const vi = v.gaps.indexOf(v.widest);
  return { y0: h.points[hi], y1: h.points[hi + 1], x0: v.points[vi], x1: v.points[vi + 1] };
}

// An authored input with unsorted cuts, used to show why the sort must come first.
const UNSORTED_DEMO = buildTrace(EXAMPLES[2].input);

function EdgeScene({ edge }) {
  const [h, v] = axisSummary(edge.run);
  return <>
    <Board {...edge.input} piece={bestPiece(edge.run)} />
    <Strip label="Horizontal gaps" points={h.points} best={h.gaps.indexOf(h.widest)} />
    <Strip label="Vertical gaps" points={v.points} best={v.gaps.indexOf(v.widest)} />
    <output aria-label="Result">Widest gaps {h.widest} and {v.widest}; area {edge.run.result}.</output>
  </>;
}

const IMPLEMENTATION = ['read-input', 'sort-points', 'measure-gaps', 'multiply', 'return-answer'];

export default function LearningScenes({ scene, beat, run }) {
  if (beat?.edge) return <EdgeScene edge={beat.edge} />;
  const id = scene.id;
  if (IMPLEMENTATION.includes(id)) {
    const step = beat?.step;
    if (!step) return <p>Nothing to show for this step.</p>;
    const snap = step.snapshot;
    const axisLabel = snap.axis === 'vertical' ? 'Vertical' : 'Horizontal';
    return <>
      <p role="status">{step.message}</p>
      {id === 'read-input' && <Board {...run.input} />}
      {id === 'sort-points' && snap.points.length > 0 && <Ticks label={`${axisLabel} boundaries`} length={lengthOf(run, snap.axis)} marks={snap.points} />}
      {id === 'measure-gaps' && snap.points.length > 0 && <Strip label={axisLabel} points={snap.points}
        measured={snap.gaps.length} active={snap.index ?? -1}
        best={snap.gaps.length ? snap.gaps.indexOf(Math.max(...snap.gaps)) : -1} />}
      {id === 'multiply' && <Board {...run.input} piece={bestPiece(run)} />}
      {id === 'return-answer' && <>
        <Board {...run.input} piece={bestPiece(run)} />
        <output aria-label="Result">Answer: {run.result}</output>
      </>}
    </>;
  }

  const [h, v] = axisSummary(run);
  const hi = h.gaps.indexOf(h.widest);
  const text = beat?.narration ?? scene.title;

  if (id === 'input-output') return <>
    <p>{text}</p>
    <Board {...run.input} />
    <p>Example input: {run.input.h} by {run.input.w} cake, {run.input.horizontalCuts.length} horizontal and {run.input.verticalCuts.length} vertical cuts.</p>
  </>;
  if (id === 'expected-result') return <>
    <p>{text}</p>
    <Board {...run.input} piece={bestPiece(run)} />
    <output aria-label="Result">Largest piece area: {run.result}</output>
  </>;
  if (id === 'axes-separate') return <>
    <p>{text}</p>
    <Strip label="Horizontal gaps" points={h.points} best={hi} />
    <Strip label="Vertical gaps" points={v.points} best={v.gaps.indexOf(v.widest)} />
    <Board {...run.input} piece={bestPiece(run)} />
  </>;
  if (id === 'edges-are-cuts') return <>
    <p>{text}</p>
    <Ticks label="Horizontal cuts only" length={run.input.h} marks={run.input.horizontalCuts} />
    <Strip label="With the sides 0 and the full length added" points={h.points} />
  </>;
  if (id === 'sort-before-gap') {
    const listed = [0, ...EXAMPLES[2].input.horizontalCuts, EXAMPLES[2].input.h];
    const diffs = listed.slice(1).map((p, i) => p - listed[i]);
    const sorted = UNSORTED_DEMO.frames.find(f => f.phase === 'sort' && f.snapshot.axis === 'horizontal').snapshot.points;
    return <>
      <p>{text}</p>
      <p>Listed order: {listed.join(', ')}. Differences between neighbours in that order: {diffs.join(', ')}. A negative value means the order is wrong.</p>
      <Strip label="Sorted boundaries of the same cuts" points={sorted} />
    </>;
  }
  if (id === 'gap-is-piece') return <>
    <p>{text}</p>
    <Strip label="Horizontal gaps" points={h.points} best={hi} />
    <Board {...run.input} piece={{ y0: h.points[hi], y1: h.points[hi + 1], x0: 0, x1: run.input.w }} />
  </>;
  if (id === 'brute-pairs') return <>
    <p>{text}</p>
    <PairGrid points={h.points} />
  </>;
  if (id === 'unit-marking') return <>
    <p>{text}</p>
    <UnitCells points={h.points} length={run.input.h} best={hi} />
  </>;
  if (id === 'sorted-gap-scan') {
    const running = h.gaps.map((_, i) => Math.max(...h.gaps.slice(0, i + 1)));
    return <>
      <p>{text}</p>
      <Strip label="Horizontal gaps in order" points={h.points} best={hi} />
      <ol>{h.gaps.map((g, i) => <li key={i}>{`Gap ${g}, largest so far ${running[i]}`}</li>)}</ol>
    </>;
  }
  if (id === 'chosen-approach') return <>
    <p>{text}</p>
    <Board {...run.input} piece={bestPiece(run)} />
  </>;
  return <p>{text}</p>;
}
