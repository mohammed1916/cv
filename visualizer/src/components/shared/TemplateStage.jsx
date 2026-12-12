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

// The template code with its changes: selecting a change highlights the lines whose text names it.
// A change with no matching line is still listed, so no change is hidden.
function TemplateCode({ template }) {
  const [active, setActive] = useState(null);
  const lines = (template.code ?? '').split('\n');
  const changes = template.commonChanges ?? [];
  const hit = change => {
    const key = (change?.match ?? change?.name ?? '').toLowerCase();
    return lines.map((line, i) => (key && line.toLowerCase().includes(key) ? i : -1)).filter(i => i >= 0);
  };
  const lit = new Set(active ? hit(changes.find(item => item.name === active)) : []);
  return <div className="template-stage__code-view">
    <pre className="template-stage__code" aria-label="Template code">
      <code>{lines.map((line, i) => <span key={i} className="template-stage__line" data-lit={lit.has(i)}>{line || ' '}{'\n'}</span>)}</code>
    </pre>
    <ul className="template-stage__list template-stage__changes" aria-label="What changes">
      {changes.map(item => <li key={item.name}>
        <button type="button" aria-pressed={active === item.name} onClick={() => setActive(current => (current === item.name ? null : item.name))}>
          <strong>{item.name}</strong>
        </button>
        <span>{item.text}</span>
      </li>)}
    </ul>
  </div>;
}
