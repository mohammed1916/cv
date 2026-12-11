import './TemplateStage.css';

// One section of the template, shown as its own guided stage: similar problems, template code,
// what changes between problems, or common patterns. `approach` (optional) names the approach it belongs to.
export default function TemplateStage({ template, section, approach }) {
  if (!template) return null;
  return <div className="template-stage" data-section={section}>
    {approach && <p className="template-stage__approach">Approach: <strong>{approach.label ?? approach.id}</strong></p>}
    {section === 'similar' && <ul className="template-stage__list">
      {(template.similarProblems ?? []).map(item => <li key={item.number}>
        <span className="template-stage__number">{item.number}</span> {item.title}
        <span className="template-stage__pattern"> — {item.pattern}</span>
      </li>)}
    </ul>}
    {section === 'code' && <pre className="template-stage__code"><code>{template.code}</code></pre>}
    {section === 'changes' && <ul className="template-stage__list">
      {(template.commonChanges ?? []).map(item => <li key={item.name}><strong>{item.name}</strong>: {item.text}</li>)}
    </ul>}
    {section === 'patterns' && <dl className="template-stage__patterns">
      {(template.patterns ?? []).map(item => <div key={item.name}><dt>{item.name}</dt><dd>{item.text}</dd></div>)}
    </dl>}
  </div>;
}
