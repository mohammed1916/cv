// Unique scene for Problem 276: the fence as posts, split into the two running counts.
// "same" posts repeat the previous colour; "different" posts take a new colour.
// Visual limit: n is at most 50 by the parser, so every post is drawn.
export default function PaintFenceScene({ run, step }) {
  const { n, k } = run.input
  const posts = Array.from({ length: n }, (_, index) => index + 1)
  const total = step.same + step.different
  const share = total === 0 ? 0 : Math.round((step.same / total) * 100)

  return <div className="pf-scene">
    <section aria-label="Fence">
      <h4>Fence of {n} posts, {k} colours</h4>
      <div className="pf-fence">
        {posts.map(post => {
          const current = step.post === post
          return <div key={post} className={`pf-post${current ? ' pf-post--current' : ''}${post > step.post ? ' pf-post--future' : ''}`}>
            {post}
          </div>
        })}
      </div>
    </section>
    <section aria-label="Running counts">
      <h4>Running counts</h4>
      <div className="pf-bars">
        <div><span>same</span><div className="pf-bar pf-bar--same" style={{ width: `${share}%` }} /><b>{step.same}</b></div>
        <div><span>different</span><div className="pf-bar pf-bar--diff" style={{ width: `${100 - share}%` }} /><b>{step.different}</b></div>
      </div>
      {step.previous !== null && <p className="pf-formula">different = ({step.previous} previous total) × ({k} − 1)</p>}
      {step.output !== null && <p className="pf-answer">Ways: {step.output}</p>}
    </section>
    <style>{`
      .pf-scene{display:flex;flex-direction:column;gap:12px}
      .pf-scene h4{margin:0 0 6px;font-size:12px}
      .pf-fence{display:flex;gap:4px;flex-wrap:wrap}
      .pf-post{width:30px;height:44px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface);font-size:12px}
      .pf-post--current{border:2px solid #8b5cf6;background:#ede9fe;font-weight:700;color:#0f172a;}
      .pf-post--future{opacity:.4}
      .pf-bars{display:flex;flex-direction:column;gap:6px;font-size:12px}
      .pf-bars>div{display:grid;grid-template-columns:70px 1fr 40px;align-items:center;gap:6px}
      .pf-bar{height:14px;border-radius:3px;min-width:2px;transition:width .3s}
      .pf-bar--same{background:#a78bfa}
      .pf-bar--diff{background:#34d399;color:#0f172a;}
      .pf-formula,.pf-answer{margin:0;font-size:12px}
      .pf-answer{font-weight:700}
    `}</style>
  </div>
}
