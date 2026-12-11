import './TemplateStage.css';

// Shared "Template" guided stage: one reusable code template, the problems it covers, what changes
// between them, and the common patterns. Sections are native details/summary, in this order:
//   1. Similar problems (number, title, pattern name)
//   2. Template (the reusable Python code)
//   3. What changes between problems
//   4. Common patterns (loops, recursive calls, index checks, null checks, fallbacks)
// `approach` (optional) names the approach the template belongs to. `similar` (optional) overrides
// template.similarProblems.
export default function TemplateStage({ template, approach, similar }) {
  if (!template) return null;
  const problems = similar ?? template.similarProblems ?? [];
  return <div className="template-stage">
    {approach && <p className="template-stage__approach">Approach: <strong>{approach.label ?? approach.id}</strong></p>}
    <details className="template-stage__section" open>
      <summary>1 · Similar problems</summary>
      <ul className="template-stage__list">
        {problems.map(item => <li key={item.number}>
          <span className="template-stage__number">{item.number}</span> {item.title}
          <span className="template-stage__pattern"> — {item.pattern}</span>
        </li>)}
      </ul>
    </details>
    <details className="template-stage__section" open>
      <summary>2 · Template</summary>
      <pre className="template-stage__code"><code>{template.code}</code></pre>
    </details>
    <details className="template-stage__section" open>
      <summary>3 · What changes between problems</summary>
      <ul className="template-stage__list">
        {(template.commonChanges ?? []).map(item => <li key={item.name}>
          <strong>{item.name}</strong>: {item.text}
        </li>)}
      </ul>
    </details>
    <details className="template-stage__section" open>
      <summary>4 · Common patterns</summary>
      <dl className="template-stage__patterns">
        {(template.patterns ?? []).map(item => <div key={item.name}>
          <dt>{item.name}</dt>
          <dd>{item.text}</dd>
        </div>)}
      </dl>
    </details>
  </div>;
}
