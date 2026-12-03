// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>;

function itemArrows(run) {
  const arrows = [];
  run.input.before_items.forEach((befores, item) => befores.forEach(before => arrows.push([before, item])));
  return arrows;
}

function ItemTable({ run }) {
  const { before_items: before } = run.input;
  return <table className="guided-table">
    <thead><tr><th>Item</th><th>Group</th><th>Must come after</th></tr></thead>
    <tbody>{before.map((befores, item) => <tr key={item}>
      <td>{item}</td><td>{run.input.group[item] >= 0 ? run.input.group[item] : 'none'}</td>
      <td>{befores.length ? befores.join(', ') : '—'}</td>
    </tr>)}</tbody>
  </table>;
}

function OrderStrip({ run }) {
  return <div className="guided-learning__pieces">{run.result.map(item => <Chip key={item} label={`${item}`} tone={`g${run.groups[item]}`} />)}</div>;
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  const frames = run.frames;
  const arrows = itemArrows(run);
  const crossGroup = arrows.filter(([a, b]) => run.groups[a] !== run.groups[b]);
  const cycle = run.result.length === 0;

  if (id === 'input-output') return <><p>{run.input.n} items, {run.input.m} named groups. Each item may have a group id (or -1 for none) and a list of items that must come before it.</p><ItemTable run={run} /><p>The output is one order of all {run.input.n} items, or an empty list if no order exists.</p></>;
  if (id === 'expected-order') return cycle
    ? <p role="status">This input has a cycle, so the answer is empty.</p>
    : <><p>Each group stays in one run, and every before-arrow points forward.</p><OrderStrip run={run} /></>;
  if (id === 'group-rule') return <><p>Items sharing a group must be placed next to each other.</p><div className="guided-learning__pieces">{[...new Set(run.groups)].map(group => <div className="guided-learning__piece" key={group}><small>Group {group}</small>{run.groups.map((g, item) => g === group ? <Chip key={item} label={`${item}`} /> : null)}</div>)}</div></>;
  if (id === 'arrow-rule') return <><p>Item arrows ({arrows.length}):</p><div className="guided-learning__pieces">{arrows.map(([a, b]) => <Chip key={`${a}-${b}`} label={`${a} → ${b}`} />)}</div><p>Arrows between groups ({crossGroup.length}) decide the group order.</p></>;
  if (id === 'cycle-rule') return <><p>If the arrows form a loop, no item or group can go first. The solver returns an empty answer.</p><p role="status">{cycle ? 'This input has a cycle.' : 'This input has no cycle, so an order exists.'}</p></>;
  if (id === 'two-layers') return <><p>First order the groups using the arrows between them. Then order the items using the item arrows. Finally merge: items follow the group order, and keep their item order within a group.</p></>;
  if (id === 'stable-merge') return <><p>The merge sort is stable: items with the same group rank keep the order the item sort gave them.</p><OrderStrip run={run} /></>;
  if (id === 'single-sort') return <><p>One topological sort over all items would ignore groups, so a group's items could be split apart.</p></>;
  if (id === 'two-sorts') return <><p>Sort groups, sort items, then merge by group rank. Each group's items stay contiguous.</p></>;
  if (id === 'chosen-strategy') return <><p>Two topological sorts and a stable merge. This keeps every group contiguous and respects every arrow.</p></>;
  if (id === 'group-ids') return <><p>Items with group -1 get their own group id, after the given ids.</p><div className="guided-learning__pieces">{run.input.group.map((g, item) => <Chip key={item} label={`${item}: ${g} → ${run.groups[item]}`} />)}</div></>;
  if (id === 'item-sort' || id === 'group-sort' || id === 'merge') {
    const kind = { 'item-sort': 'items', 'group-sort': 'groups', merge: 'merge' }[id];
    const latest = frames.filter(f => f.kind === kind).at(-1);
    return <><p role="status">{latest?.message ?? 'Nothing to show for this step.'}</p><OrderStrip run={run} /></>;
  }
  return <OrderStrip run={run} />;
}

const STEP_KINDS = { 'group-ids': 'assign', 'item-sort': 'items', 'group-sort': 'groups', merge: 'merge' };

// Narration comes from the same trace frames that drive the walkthrough.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const kind = STEP_KINDS[scene.id];
  if (kind) {
    const steps = run.frames.filter(f => f.kind === kind);
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }));
  }
  const text = {
    'input-output': 'Each item has an optional group and a list of items that must come before it. The output is one order of all items.',
    'expected-order': 'Every group forms one run, and every before-arrow points forward.',
    'group-rule': 'Items in one group must be placed next to each other, so a group is never split.',
    'arrow-rule': 'An arrow from a to b means a must come before b. Arrows between groups decide the group order.',
    'cycle-rule': 'A cycle means no order can satisfy every arrow, so the answer is empty.',
    'two-layers': 'Order the groups first, then the items, then merge items group by group.',
    'stable-merge': 'The merge keeps each item in its group and keeps the item order from the item sort.',
    'single-sort': 'One sort over all items ignores groups, so a group could be split apart.',
    'two-sorts': 'Sort the groups, sort the items, then merge by group rank.',
    'chosen-strategy': 'Two topological sorts and a stable merge keep groups contiguous and respect every arrow.',
  }[scene.id] ?? scene.title;
  return [{ title: scene.title, narration: text }];
}
