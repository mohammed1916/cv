import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import './TemplateStage.css';
import { problemLink, problemPath } from './problemLinks';

const RELATION_LABEL = { variation_of: 'Variation of', similar_to: 'Similar to', prerequisite_for: 'Prerequisite for' };

// Solution code of every problem the visualizer has, keyed by problem number (from problems/ProblemNNN/algorithm.js).
const solutionModules = import.meta.glob('../../problems/Problem*/algorithm.js', { eager: true });
const solutionByNumber = new Map();
for (const [path, mod] of Object.entries(solutionModules)) {
  const match = path.match(/Problem(\d+)\//);
  if (match && typeof mod.python === 'string') solutionByNumber.set(match[1], mod.python);
}
export function solutionCode(number) {
  return solutionByNumber.get(String(number)) ?? null;
}

// Compare selection shared by the Similar and Template scenes, so one Compare choice follows you between them.
const CompareContext = createContext(null);
export function TemplateCompareProvider({ children }) {
  const [compare, setCompare] = useState(null); // { number, title } of the problem compared with the template
  const value = useMemo(() => ({ compare, setCompare }), [compare]);
  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}
function useCompare() {
  return useContext(CompareContext) ?? { compare: null, setCompare: () => {} };
}

// Line diff by longest common subsequence, as rows that pair left and right line numbers (like git's side-by-side view).
export function sideBySide(a, b) {
  const n = a.length, m = b.length;
  const t = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i -= 1) for (let j = m - 1; j >= 0; j -= 1) {
    t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  }
  const rows = [];
  let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) { rows.push({ kind: 'same', left: { no: i + 1, text: a[i] }, right: { no: j + 1, text: b[j] } }); i += 1; j += 1; }
    else if (i < n && (j >= m || t[i + 1][j] >= t[i][j + 1])) { rows.push({ kind: 'del', left: { no: i + 1, text: a[i] }, right: null }); i += 1; }
    else { rows.push({ kind: 'add', left: null, right: { no: j + 1, text: b[j] } }); j += 1; }
  }
  // Pair a removed line with the added line that replaces it, so the two sides line up as a change.
  const paired = [];
  for (let k = 0; k < rows.length; k += 1) {
    const dels = [];
    while (k < rows.length && rows[k].kind === 'del') dels.push(rows[k++]);
    const adds = [];
    while (k < rows.length && rows[k].kind === 'add') adds.push(rows[k++]);
    k -= 1;
    const count = Math.max(dels.length, adds.length);
    for (let x = 0; x < count; x += 1) {
      const d = dels[x], ad = adds[x];
      if (d && ad) paired.push({ kind: 'change', left: d.left, right: ad.right });
      else if (d) paired.push(d);
      else paired.push(ad);
    }
    if (!dels.length && !adds.length) paired.push(rows[k]);
  }
  return paired;
}

// Token-level diff of one modified line pair: only the tokens that differ are marked, the rest stays neutral.
// Returns { left, right }, each a list of { text, changed }; whitespace and punctuation are tokens too.
export function tokenDiff(a, b) {
  const tokenize = text => text.match(/\w+|\s+|[^\w\s]/g) ?? [];
  const x = tokenize(a), y = tokenize(b);
  const n = x.length, m = y.length;
  const t = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i -= 1) for (let j = m - 1; j >= 0; j -= 1) {
    t[i][j] = x[i] === y[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  }
  const left = [], right = [];
  let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && x[i] === y[j]) { left.push({ text: x[i], changed: false }); right.push({ text: y[j], changed: false }); i += 1; j += 1; }
    else if (i < n && (j >= m || t[i + 1][j] >= t[i][j + 1])) { left.push({ text: x[i], changed: true }); i += 1; }
    else { right.push({ text: y[j], changed: true }); j += 1; }
  }
  return { left, right };
}

// Renders one side of a row: a changed row shows token-level marks, other rows show plain text.
function Cell({ segments, text, side }) {
  if (segments) return <code>{segments.map((seg, k) => seg.changed
    ? <mark key={k} className={`template-diff__tok template-diff__tok--${side}`}>{seg.text}</mark>
    : <span key={k}>{seg.text}</span>)}</code>;
  return <code>{text ?? ''}</code>;
}

// Git-style side-by-side diff: line numbers on each side, removed lines red on the left, added green on the right.
function SideBySideDiff({ template, other, otherLabel }) {
  const rows = useMemo(() => sideBySide(template.split('\n'), other.split('\n')), [template, other]);
  // Token marks for each modified pair; unmodified and one-sided rows need none.
  const tokens = useMemo(() => rows.map(row => (row.kind === 'change' ? tokenDiff(row.left.text, row.right.text) : null)), [rows]);
  const stats = rows.reduce((acc, row) => ({ ...acc, [row.kind]: (acc[row.kind] ?? 0) + 1 }), {});
  return <div className="template-diff">
    <div className="template-diff__head">
      <span>Template</span><span>{otherLabel}</span>
    </div>
    <div className="template-diff__summary">{stats.change ?? 0} changed · {stats.add ?? 0} added · {stats.del ?? 0} removed · {stats.same ?? 0} unchanged</div>
    <table className="template-diff__table" aria-label="Side by side diff">
      <tbody>
        {rows.map((row, i) => <tr key={i} className={`template-diff__row template-diff__row--${row.kind}`}>
          <td className="template-diff__no">{row.left?.no ?? ''}</td>
          <td className="template-diff__code template-diff__code--left">{row.kind === 'change'
            ? <Cell segments={tokens[i].left} side="old" />
            : <Cell text={row.left ? row.left.text || ' ' : ''} />}</td>
          <td className="template-diff__no">{row.right?.no ?? ''}</td>
          <td className="template-diff__code template-diff__code--right">{row.kind === 'change'
            ? <Cell segments={tokens[i].right} side="new" />
            : <Cell text={row.right ? row.right.text || ' ' : ''} />}</td>
        </tr>)}
      </tbody>
    </table>
  </div>;
}

// Shared Compare control: shows the current comparison and opens the diff in a popup.
function CompareBar({ template }) {
  const { compare, setCompare } = useCompare();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = event => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  if (!compare) return <p className="template-stage__compare-empty">Choose a similar problem to compare its solution with this template.</p>;
  const other = solutionCode(compare.number);
  return <div className="template-stage__comparebar" role="group" aria-label="Comparison">
    <span>Comparing with <strong>{compare.number}</strong> {compare.title}</span>
    <button type="button" onClick={() => setOpen(true)} disabled={!other}>Open diff</button>
    <button type="button" onClick={() => setCompare(null)}>Clear</button>
    {open && other && createPortal(<div className="template-diff-overlay" onMouseDown={event => { if (event.target === event.currentTarget) setOpen(false); }}>
    <div className="template-diff-pop" role="dialog" aria-modal="true" aria-label={`Diff with problem ${compare.number}`}>
      <div className="template-diff-pop__head">
        <strong>Template vs {compare.number} {compare.title}</strong>
        <button type="button" className="ui-close" aria-label="Close diff" onClick={() => setOpen(false)}>×</button>
      </div>
      <SideBySideDiff template={template.code ?? ''} other={other} otherLabel={`${compare.number} ${compare.title}`} />
    </div>
    </div>, document.body)}
  </div>;
}

// Similar problems: the list every other scene points back to. Compare picks the one shared by all scenes.
function SimilarScene({ template }) {
  const { compare, setCompare } = useCompare();
  return <div className="template-stage__similar-scene" data-section="similar">
    <CompareBar template={template} />
    <ol className="template-stage__similar">
      {(template.similarProblems ?? []).map(item => {
        const own = problemLink(item.number);
        const title = own?.title || item.title;
        const hasCode = solutionCode(item.number) !== null;
        const selected = compare?.number === item.number;
        return <li key={item.number} className="template-stage__similar-item" data-selected={selected}>
          <span className="template-stage__number">{item.number}</span>
          <div>
            {own ? <a className="template-stage__link" href={problemPath(own.slug)}>{title}</a> : <span className="template-stage__title">{title}</span>}
            {item.relation && <span className="template-stage__relation">{RELATION_LABEL[item.relation] ?? item.relation}</span>}
            <small className="template-stage__pattern">{item.pattern}</small>
            {!own && <small className="template-stage__missing">Not in the visualizer yet</small>}
          </div>
          {hasCode && <button type="button" aria-pressed={selected} onClick={() => setCompare(selected ? null : { number: item.number, title })}>{selected ? 'Comparing' : 'Compare'}</button>}
        </li>;
      })}
    </ol>
  </div>;
}

// Template code with the changes that adapt it: each change's chip highlights the lines that name it.
function TemplateCode({ template }) {
  const [activeChange, setActiveChange] = useState(null);
  const lines = (template.code ?? '').split('\n');
  const changes = template.commonChanges ?? [];
  const linesFor = change => {
    const key = (change?.match ?? change?.name ?? '').toLowerCase();
    return key ? lines.map((line, i) => (line.toLowerCase().includes(key) ? i : -1)).filter(i => i >= 0) : [];
  };
  const lit = new Set(activeChange ? linesFor(changes.find(item => item.name === activeChange)) : []);
  return <div className="template-stage__code-view">
    <CompareBar template={template} />
    <h4 className="template-stage__changes-head">What changes</h4>
    <div className="template-stage__chips" role="group" aria-label="What changes">
      {changes.map(item => <button key={item.name} type="button" className="template-stage__chip" aria-pressed={activeChange === item.name} title={item.text}
        onClick={() => setActiveChange(current => (current === item.name ? null : item.name))}>{item.name}</button>)}
    </div>
    <pre className="template-stage__code" aria-label="Template code"><code>{lines.map((line, i) => <span key={i} className="template-stage__line" data-lit={lit.has(i)}>{line || ' '}{'\n'}</span>)}</code></pre>
  </div>;
}

// Algorithm diff scene: the chosen similar problem's solution beside the template, in the same shared Compare context.
function DiffScene({ template }) {
  const { compare } = useCompare();
  const other = compare ? solutionCode(compare.number) : null;
  return <div className="template-stage__diff-scene">
    <CompareBar template={template} />
    {other
      ? <SideBySideDiff template={template.code ?? ''} other={other} otherLabel={`${compare.number} ${compare.title}`} />
      : <p className="template-stage__compare-empty">Choose a similar problem in the Similar scene to see the algorithm diff here.</p>}
  </div>;
}

// One section of the template, shown as its own guided stage: similar problems, template code (with its changes),
// or common patterns. `approach` (optional) names the approach it belongs to.
export default function TemplateStage({ template, section, approach }) {
  if (!template) return null;
  return <div className="template-stage" data-section={section}>
    <nav className="template-stage__path" aria-label="Template hierarchy">
      {[template.category, template.pattern, template.templateName].filter(Boolean).map((part, i) => <span key={i}>{i > 0 && <span aria-hidden="true"> → </span>}{part}</span>)}
    </nav>
    {approach && <p className="template-stage__approach">Approach: <strong>{approach.label ?? approach.id}</strong></p>}
    {section === 'similar' && <SimilarScene template={template} />}
    {section === 'code' && <TemplateCode template={template} />}
    {section === 'diff' && <DiffScene template={template} />}
    {section === 'patterns' && <div className="template-stage__patterns-scene">
      <CompareBar template={template} />
      <dl className="template-stage__patterns">
        {(template.patterns ?? []).map(item => <div key={item.name}><dt>{item.name}</dt><dd>{item.text}</dd></div>)}
      </dl>
    </div>}
  </div>;
}
