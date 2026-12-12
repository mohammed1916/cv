import { useState } from 'react';
import './TemplateStage.css';
import { problemLink, problemPath } from './problemLinks';

const RELATION_LABEL = { variation_of: 'Variation of', similar_to: 'Similar to', prerequisite_for: 'Prerequisite for' };

// One section of the template, shown as its own guided stage: similar problems, template code,
// what changes between problems, or common patterns. `approach` (optional) names the approach it belongs to.
export default function TemplateStage({ template, section, approach }) {
  if (!template) return null;
  return <div className="template-stage" data-section={section}>
    <nav className="template-stage__path" aria-label="Template hierarchy">
      {[template.category, template.pattern, template.templateName].filter(Boolean).map((part, i) => <span key={i}>{i > 0 && <span aria-hidden="true"> → </span>}{part}</span>)}
    </nav>
    {approach && <p className="template-stage__approach">Approach: <strong>{approach.label ?? approach.id}</strong></p>}
    {section === 'similar' && <ol className="template-stage__similar">
      {(template.similarProblems ?? []).map(item => {
        const own = problemLink(item.number);
        return <li key={item.number} className="template-stage__similar-item">
          <span className="template-stage__number">{item.number}</span>
          <div>
            {own
              ? <a className="template-stage__link" href={problemPath(own.slug)}>{own.title || item.title}</a>
              : <span className="template-stage__title">{item.title}</span>}
            {item.relation && <span className="template-stage__relation">{RELATION_LABEL[item.relation] ?? item.relation}</span>}
            <small className="template-stage__pattern">{item.pattern}</small>
            {!own && <small className="template-stage__missing">Not in the visualizer yet</small>}
          </div>
        </li>;
      })}
    </ol>}
    {section === 'code' && <TemplateCode template={template} />}
    {section === 'patterns' && <dl className="template-stage__patterns">
      {(template.patterns ?? []).map(item => <div key={item.name}><dt>{item.name}</dt><dd>{item.text}</dd></div>)}
    </dl>}
  </div>;
}

// Solution code of every problem the visualizer has, keyed by problem number, from each problems/ProblemNNN/algorithm.js.
const solutionModules = import.meta.glob('../../problems/Problem*/algorithm.js', { eager: true });
const solutionByNumber = new Map();
for (const [path, mod] of Object.entries(solutionModules)) {
  const match = path.match(/Problem(\d+)\//);
  if (match && typeof mod.python === 'string') solutionByNumber.set(match[1], mod.python);
}
export function solutionCode(number) {
  return solutionByNumber.get(String(number)) ?? null;
}

// Line diff by longest common subsequence: { type: 'same' | 'del' | 'add', text } in reading order.
export function lineDiff(a, b) {
  const n = a.length, m = b.length;
  const t = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i -= 1) for (let j = m - 1; j >= 0; j -= 1) {
    t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  }
  const out = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { out.push({ type: 'same', text: a[i] }); i += 1; j += 1; }
    else if (t[i + 1][j] >= t[i][j + 1]) { out.push({ type: 'del', text: a[i] }); i += 1; }
    else { out.push({ type: 'add', text: b[j] }); j += 1; }
  }
  while (i < n) { out.push({ type: 'del', text: a[i] }); i += 1; }
  while (j < m) { out.push({ type: 'add', text: b[j] }); j += 1; }
  return out;
}

// The template scene: change chips highlight their lines in the code; similar problems open a diff against the template.
function TemplateCode({ template }) {
  const [activeChange, setActiveChange] = useState(null);
  const [compare, setCompare] = useState(null);
  const lines = (template.code ?? '').split('\n');
  const changes = template.commonChanges ?? [];
  const similar = template.similarProblems ?? [];
  const linesFor = change => {
    const key = (change?.match ?? change?.name ?? '').toLowerCase();
    return key ? lines.map((line, i) => (line.toLowerCase().includes(key) ? i : -1)).filter(i => i >= 0) : [];
  };
  const lit = new Set(activeChange ? linesFor(changes.find(item => item.name === activeChange)) : []);
  const other = compare ? solutionCode(compare) : null;
  const diff = other ? lineDiff(lines, other.split('\n')) : null;

  return <div className="template-stage__code-view">
    <div className="template-stage__chips" role="group" aria-label="What changes">
      {changes.map(item => <button key={item.name} type="button" className="template-stage__chip" aria-pressed={activeChange === item.name} title={item.text}
        onClick={() => { setCompare(null); setActiveChange(current => (current === item.name ? null : item.name)); }}>{item.name}</button>)}
    </div>
    <div className="template-stage__main">
      <div className="template-stage__pane">
        {diff
          ? <>
            <div className="template-stage__diff-head"><span>Template → P{compare}</span><button type="button" onClick={() => setCompare(null)}>Back to template</button></div>
            <pre className="template-stage__code template-stage__diff" aria-label={`Diff: template and problem ${compare}`}><code>{diff.map((row, i) => <span key={i} className={`template-stage__diff-row template-stage__diff-row--${row.type}`}>
              {row.type === 'del' ? '− ' : row.type === 'add' ? '+ ' : '  '}{row.text || ' '}{'\n'}</span>)}</code></pre>
          </>
          : <pre className="template-stage__code" aria-label="Template code"><code>{lines.map((line, i) => <span key={i} className="template-stage__line" data-lit={lit.has(i)}>{line || ' '}{'\n'}</span>)}</code></pre>}
      </div>
      <aside className="template-stage__similar-list" aria-label="Similar problems">
        <h4>Similar problems</h4>
        {similar.map(item => {
          const own = problemLink(item.number);
          const hasCode = solutionCode(item.number) !== null;
          return <div key={item.number} className="template-stage__similar-row" data-selected={compare === item.number}>
            <span className="template-stage__number">{item.number}</span>
            <span className="template-stage__similar-title">{own ? (own.title || item.title) : item.title}</span>
            {item.relation && <small className="template-stage__relation">{RELATION_LABEL[item.relation] ?? item.relation}</small>}
            {hasCode
              ? <button type="button" aria-pressed={compare === item.number} onClick={() => { setActiveChange(null); setCompare(current => (current === item.number ? null : item.number)); }}>Compare</button>
              : <small className="template-stage__missing">Not in the visualizer yet</small>}
          </div>;
        })}
      </aside>
    </div>
  </div>;
}
