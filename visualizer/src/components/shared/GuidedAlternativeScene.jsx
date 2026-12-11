import './TemplateStage.css';

// One alternative as its own guided stage: the idea, its cost, and its Python code.
export default function GuidedAlternativeScene({ name, intuition, time, space, code }) {
  return <div className="template-stage" data-scene="alternative">
    <p>{intuition}</p>
    {(time || space) && <p className="template-stage__pattern">Time {time ?? '—'} · Space {space ?? '—'}</p>}
    {code && <pre className="template-stage__code"><code>{code}</code></pre>}
  </div>;
}
