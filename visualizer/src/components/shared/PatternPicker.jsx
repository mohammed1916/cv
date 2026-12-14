import PatternIcon from '../PatternIcon';
import '../Blind75Catalogue.css';

// The one algorithm-pattern list: a row per topic with its icon and count. The catalogue sidebar filters by it
// (pass onSelect); the Template stage's learning map shows it read-only (omit onSelect, so rows are not buttons).
// `topics` is a flat list, or groups: a topic with `children` renders as a group with a sticky header and indented
// subtopic rows beneath it. A topic without `children` is a flat row, so the flat callers are unchanged.
// `selected` is one topic id, or a Set of ids for topics shown as active.
export default function PatternPicker({ topics, selected = null, onSelect, allLabel, allCount, ariaLabel = 'Algorithm patterns', label = 'Algorithm patterns' }) {
  const isOn = id => (selected instanceof Set ? selected.has(id) : selected === id);
  const renderRow = (t, { child = false, header = false } = {}) => {
    const on = isOn(t.id);
    const classes = ['b75-pattern', on && 'is-active', child && 'is-child', header && 'b75-pattern-group-head'].filter(Boolean).join(' ');
    const body = <>
      <span className="b75-pattern-name">{child ? null : <PatternIcon topic={t.id === 'All' ? 'all' : t.id} className="b75-pattern-icon" />}{t.title}</span>
      <span className="b75-pattern-count">{t.count}</span>
    </>;
    return onSelect
      ? <button key={t.id} type="button" className={classes} aria-current={on ? 'true' : undefined} onClick={() => onSelect(t.id)}>{body}</button>
      : <div key={t.id} className={classes}>{body}</div>;
  };
  return (
    <aside className="b75-sidebar" aria-label={ariaLabel}>
      <p className="b75-sidebar-label">{label}</p>
      {allLabel && renderRow({ id: 'All', title: allLabel, count: allCount })}
      {topics.map(t => t.children
        ? <div key={t.id} className="b75-pattern-group" role="group" aria-label={t.title}>
          {renderRow(t, { header: true })}
          {t.children.map(c => renderRow(c, { child: true }))}
        </div>
        : renderRow(t))}
    </aside>
  );
}
