import IndexedSequence from '../../components/shared/IndexedSequence';

// Teaching views of the jump window: the focused tutorial view and the full view. Shared by the route and the case scenes.
export function FocusedJumpWindow({ step, focus }) {
  const w = step.jumpWindow, s = step.sequence;
  const range = w.earliest === null ? 'empty' : `[${w.earliest}..${w.latest}]`;
  return <div className="jump-window jump-window--focused">
    {focus.includes('decision') && <IndexedSequence label="Input cells (1 = blocked)" length={s.length} active={w.destination}
      valueAt={k => s[k]} roleAt={k => inputRole(k, w, s)} />}
    <IndexedSequence label="Reachable flags (R = reachable)" length={s.length} active={w.destination}
      valueAt={k => (w.reachable[k] ? 'R' : '·')} roleAt={k => reachableRole(k, w)} />
    {focus.includes('empty') && <p className="jump-window__empty" role="status">Empty window: no legal predecessor exists for {w.destination} yet.</p>}
    {focus.includes('empty') === false && w.earliest !== null && <p className="jump-window__range">Legal predecessor window {range}</p>}
  </div>;
}

export function FullJumpWindow({ step }) {
  const w = step.jumpWindow, s = step.sequence;
  const decision = w.decided === null ? 'Pending' : w.decided ? 'Reachable' : 'Unreachable';
  const range = w.earliest === null ? 'empty: no legal predecessor exists yet' : `[${w.earliest}..${w.latest}]`;
  return <div className="jump-window">
    <IndexedSequence label="Launch positions (1 = blocked)" length={s.length} active={w.destination}
      valueAt={k => s[k]} roleAt={k => inputRole(k, w, s) || reachableRole(k, w)} />
    <IndexedSequence label="Reachable flags (R = reachable, · = not yet or unreachable)" length={s.length} active={w.destination}
      valueAt={k => (w.reachable[k] ? 'R' : '·')} roleAt={k => reachableRole(k, w)} />
    <dl className="jump-window__facts" aria-label="Legal predecessor window">
      <dt>Destination</dt><dd>{w.destination}</dd>
      <dt>Legal predecessors</dt><dd>{range}</dd>
      <dt>Enters the window</dt><dd>{w.entering === null ? 'none yet' : `${w.entering} (${w.enterValue ? 'reachable' : 'unreachable'})`}</dd>
      <dt>Leaves the window</dt><dd>{w.leaving === null ? 'none yet' : `${w.leaving} (${w.leaveValue ? 'reachable' : 'unreachable'})`}</dd>
      <dt>Reachable contributors</dt><dd>{w.contributors.length ? w.contributors.join(', ') : 'none'}</dd>
      <dt>Count in window</dt><dd>{w.count ?? 'not updated yet'}</dd>
      <dt>Destination character</dt><dd>{s[w.destination]==='1' ? "'1': blocked" : "'0': open"}</dd>
      <dt>Decision</dt><dd>{decision}</dd>
    </dl>
    <p className="jump-window__reason">{w.reason}</p>
  </div>;
}
