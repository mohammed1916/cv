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
    {section === 'code' && <pre className="template-stage__code"><code>{template.code}</code></pre>}
    {section === 'changes' && <ul className="template-stage__list">
      {(template.commonChanges ?? []).map(item => <li key={item.name}><strong>{item.name}</strong>: {item.text}</li>)}
    </ul>}
    {section === 'patterns' && <dl className="template-stage__patterns">
      {(template.patterns ?? []).map(item => <div key={item.name}><dt>{item.name}</dt><dd>{item.text}</dd></div>)}
    </dl>}
  </div>;
}
