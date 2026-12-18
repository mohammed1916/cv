import { useMemo, useState } from 'react';
import './ApproachMethodSwitch.css';

// Interactive Lab: choose the method whose code is shown. The main solution keeps the existing code panel
// (children). An alternate shows its summary, cost and Python, and runs on the current input so the learner
// can see whether it gives the same answer as the visual. With no alternates, children render unchanged.
const same = (a, b) => JSON.stringify(normalise(a)) === JSON.stringify(normalise(b));
const normalise = v => (Array.isArray(v) ? v.map(normalise).map(x => JSON.stringify(x)).sort() : v);

export default function ApproachMethodSwitch({ alternatives = [], definition, run, input, children }) {
  const [picked, setPicked] = useState('main');
  const alt = alternatives.find(item => item.id === picked) || null;
  const check = useMemo(() => {
    if (!alt) return null;
    try {
      const got = alt.solve(definition.parse(input));
      const want = run?.result;
      return same(got, want)
        ? { ok: true, text: `Same answer as the visual: ${JSON.stringify(got)}` }
        : { ok: false, text: `Differs: this method gives ${JSON.stringify(got)}, the visual gives ${JSON.stringify(want)}` };
    } catch (error) {
      return { ok: false, text: `Could not run this method on this input: ${error.message}` };
    }
  }, [alt, definition, input, run]);

  if (!alternatives.length) return children;
  const mainName = definition.approaches?.[0]?.name ?? 'Main solution';
  return <div className="approach-switch">
    <div className="approach-switch__tabs" role="group" aria-label="Method">
      <button type="button" aria-pressed={!alt} onClick={() => setPicked('main')}>{mainName}</button>
      {alternatives.map(item => <button key={item.id} type="button" aria-pressed={alt?.id === item.id} onClick={() => setPicked(item.id)}>{item.name}</button>)}
    </div>
    {!alt && children}
    {alt && <section className="approach-switch__body" aria-label={`${alt.name} method`}>
      <p className="approach-switch__cost">{alt.time} time · {alt.space} space</p>
      <p>{alt.intuition}</p>
      {check && <p className={`approach-switch__check${check.ok ? ' is-ok' : ' is-off'}`} role="status">{check.text}</p>}
      <pre className="approach-switch__code"><code>{alt.python}</code></pre>
    </section>}
  </div>;
}
