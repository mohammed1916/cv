// Scenes for the guided story. Every beat is taken from the real trace frames built by buildTrace in algorithm.js.
// Scene ids match the phases in index.jsx: start, price, offer, done.

const ITEM_NAMES = ['A', 'B', 'C', 'D', 'E', 'F'];

const grid = { display: 'grid', gap: 8, justifyItems: 'center' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };
const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const hotChip = { ...chip, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 };

// Frames that belong to each scene. The offer scene covers both fitting offers and memo reuse.
const SCENE_FILTERS = {
  start: frame => frame.phase === 'start',
  price: frame => frame.phase === 'price',
  offer: frame => frame.phase === 'offer',
  done: frame => frame.phase === 'done',
};

const SCENE_TITLES = {
  start: 'Remaining needs',
  price: 'List price baseline',
  offer: 'Try an offer',
  done: 'Answer',
};

// Fixed narration for each scene. Frame messages are appended so each beat names the actual numbers.
const SCENE_TEXT = {
  start: 'Begin with the full shopping list. Nothing is priced yet; every later step works on a smaller remainder of this list.',
  price: 'Before any bundle is considered, price the remaining items one by one. This total is the starting best, and an offer must beat it to matter.',
  offer: 'An offer is usable only when every item it contains is still needed. Use it, then solve the smaller remainder. If that remainder was seen before, reuse the saved answer.',
  done: 'Every offer has been checked against every remainder reached, and the memo holds the answer for each. The cheapest total for the original list is the result.',
};

// Turns a frame's counts into a readable list of items, for example "2A, 1C".
function describeNeeds(counts) {
  return counts
    .map((q, i) => (q ? `${q}${ITEM_NAMES[i]}` : null))
    .filter(Boolean)
    .join(', ') || 'nothing';
}

export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames)) return [];
  const filter = SCENE_FILTERS[scene.id];
  if (!filter) return [];
  const frames = run.frames.filter(filter);
  if (!frames.length) return [];
  return frames.map(frame => ({
    title: SCENE_TITLES[scene.id] ?? scene.title,
    narration: `${SCENE_TEXT[scene.id]} ${frame.why}`,
    frame,
  }));
}

// Shows the remaining needs and the list price for one frame.
function NeedsTable({ run, counts }) {
  return <div style={grid}>
    <div style={row}>
      {counts.map((q, i) => <span key={i} style={chip}>{ITEM_NAMES[i]}: need {q} at {run.input.price[i]}</span>)}
    </div>
    <small>Remaining: {describeNeeds(counts)}</small>
  </div>;
}

// The offer under consideration, with whether it fits the remaining needs.
function OfferCard({ offer, counts }) {
  const fits = offer.slice(0, -1).every((c, i) => c <= counts[i]);
  const label = offer.slice(0, -1).map((c, i) => (c ? `${c}${ITEM_NAMES[i]}` : '')).filter(Boolean).join(' + ');
  return <span style={fits ? hotChip : chip}>{label} for {offer[offer.length - 1]} · {fits ? 'fits' : 'does not fit'}</span>;
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame;
  if (!frame || !run) {
    return <p>{SCENE_TEXT[scene.id] ?? 'Run the example to see this step.'}</p>;
  }
  return <div style={grid}>
    <p><strong>{frame.message}</strong></p>
    <NeedsTable run={run} counts={frame.needs} />
    {frame.phase === 'price' && <output aria-label="List price of remaining needs">{`List price: ${frame.best}`}</output>}
    {frame.phase === 'offer' && frame.offer && <OfferCard offer={frame.offer} counts={frame.needs} />}
    {frame.compare && <output aria-label="Offer comparison">{`${frame.compare.left.label} ${frame.compare.left.value} ${frame.compare.op} ${frame.compare.right.label} ${frame.compare.right.value}. ${frame.compare.verdict}`}</output>}
    {frame.phase === 'done' && <output aria-label="Answer">{`Minimum price: ${frame.result}`}</output>}
    {frame.best !== null && frame.best !== undefined && frame.phase !== 'done' && <small>Best for these needs so far: {frame.best}</small>}
  </div>;
}
