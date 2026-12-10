import './RequirementVisuals.css';

// Requirement scenes: a "Given street" row over a "Result" row, one card per requirement.
// No algorithm state (house, buckets, loop position) is shown here; only the street and what the rule says about it.
const SPECS = {
  // Requirement 1: every H needs a bucket beside it. Each H is marked as unfed; no placement is shown.
  'req-each-hamster': {
    given: 'H.H', marks: { 0: { tone: 'hungry', below: 'needs a bucket' }, 2: { tone: 'hungry', below: 'needs a bucket' } },
    caption: 'Every H needs a bucket on a neighbouring cell.',
  },
  // Requirement 2: a bucket must be at i-1 or i+1. A bucket at i+2 is not allowed, so it is shown rejected.
  'req-adjacent': {
    given: '..H..', marks: {
      1: { tone: 'valid', badge: 'ok', below: 'i − 1: allowed' },
      2: { tone: 'current', below: 'the hamster' },
      3: { tone: 'valid', badge: 'ok', below: 'i + 1: allowed' },
      4: { tone: 'blocked', badge: '✕', below: 'i + 2: not allowed' },
    },
    caption: 'A bucket must sit on i − 1 or i + 1. A cell two away does not count.',
  },
  // Requirement 3: buckets go only on empty cells. An H cell is rejected; a '.' cell is allowed.
  'req-only-empty': {
    given: 'H.', marks: {
      0: { tone: 'blocked', badge: '✕', below: 'H: no bucket' },
      1: { tone: 'valid', badge: 'ok', below: '.: allowed' },
    },
    caption: 'A bucket only goes on an empty cell (.), never on a hamster.',
  },
  // Requirement 4: if a hamster has no empty neighbour, the answer is -1.
  'req-impossible': {
    given: '.HHH.', marks: {
      1: { tone: 'blocked', badge: '✕', below: 'neighbour is H' },
      2: { tone: 'rose', below: 'trapped' },
      3: { tone: 'blocked', badge: '✕', below: 'neighbour is H' },
    },
    pill: 'Return -1 · trapped hamster at index 2',
    caption: 'No empty neighbour means no valid placement, so the answer is -1.',
  },
};

function Street({ cells, marks = {} }) {
  return <div className="rv-street">
    {[...cells].map((cell, i) => {
      const mark = marks[i] ?? {};
      return <div key={i} className="rv-cell-wrap">
        {mark.badge && <span className={`rv-badge${mark.badge === 'ok' ? ' rv-badge--ok' : ''}`}>{mark.badge === 'ok' ? '✓' : mark.badge}</span>}
        <div className={`rv-cell${mark.tone ? ` rv-cell--${mark.tone}` : ''}${cell === '.' ? ' rv-cell--empty' : ''}`}>
          {cell}
        </div>
        <small className="rv-index">[{i}]</small>
        {mark.below && <small className="rv-note">{mark.below}</small>}
      </div>;
    })}
  </div>;
}

export default function RequirementVisual({ id }) {
  const spec = SPECS[id];
  if (!spec) return null;
  return <div className="rv">
    <section className="rv-section">
      <span className="rv-label">Given street</span>
      {spec.arrow && <span className="rv-arrow">↔ {spec.arrowLabel}</span>}
      <Street cells={spec.given} marks={spec.marks} />
    </section>
    {spec.pill && <>
      <div className="rv-down" aria-hidden="true">↓</div>
      <span className="rv-pill">{spec.pill}</span>
    </>}
    <p className="rv-caption">{spec.caption}</p>
  </div>;
}
