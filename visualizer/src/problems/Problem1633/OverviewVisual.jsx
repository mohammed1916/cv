// Overview visual for Problem 1633: Percentage of Users Attended a Contest. Own wording and invented values; loops and stops under reduced motion.
const CSS = `
@keyframes p1633-s0{0%{opacity:1}23%{opacity:1}25%,100%{opacity:0}}
@keyframes p1633-s1{0%,24%{opacity:0}25%{opacity:1}48%{opacity:1}50%,100%{opacity:0}}
@keyframes p1633-s2{0%,49%{opacity:0}50%{opacity:1}73%{opacity:1}75%,100%{opacity:0}}
@keyframes p1633-s3{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes p1633-f1{0%,24%{opacity:0}25%,100%{opacity:1}}
@keyframes p1633-f2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes p1633-f3{0%,74%{opacity:0}75%,100%{opacity:1}}
.p1633-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1633-svg{width:100%;max-width:440px;height:auto;overflow:visible}
.p1633-box{fill:var(--surface2);stroke:var(--border);stroke-width:1.2}
.p1633-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:1.6}
.p1633-line{stroke:var(--text-dim);stroke-width:1.2;fill:none}
.p1633-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1633-d{fill:var(--text-dim);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.p1633-stack{display:grid;justify-items:center;width:100%}
.p1633-c{grid-area:1/1;margin:0;text-align:center;color:var(--text-dim);opacity:0;animation-duration:12s;animation-iteration-count:infinite}
.p1633-goal{margin:0;color:var(--primary);font-weight:600;text-align:center}
.p1633-s0{animation-name:p1633-s0}.p1633-s1{animation-name:p1633-s1}.p1633-s2{animation-name:p1633-s2}.p1633-s3{animation-name:p1633-s3}
.p1633-f1,.p1633-f2,.p1633-f3{animation-duration:12s;animation-iteration-count:infinite;opacity:0}
.p1633-f1{animation-name:p1633-f1}.p1633-f2{animation-name:p1633-f2}.p1633-f3{animation-name:p1633-f3}
@media (prefers-reduced-motion: reduce){.p1633-wrap *{animation:none!important}.p1633-c{opacity:0}.p1633-c.p1633-s0{opacity:1}.p1633-f1,.p1633-f2,.p1633-f3{opacity:1}}

`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1633-wrap">
        <svg className="p1633-svg" viewBox="0 0 380 165" role="img" aria-label="Attendees divided by total users">
<circle cx="50" cy="30" r="16" className="p1633-box"/>
<circle cx="130" cy="30" r="16" className="p1633-box"/>
<circle cx="210" cy="30" r="16" className="p1633-box"/>
<circle cx="290" cy="30" r="16" className="p1633-box"/>
<circle cx="50" cy="30" r="16" className="p1633-hi p1633-f1"/>
<circle cx="130" cy="30" r="16" className="p1633-hi p1633-f1"/>
<text x="200" y="62" className="p1633-d">4 users in total</text>
<rect x="30" y="80" width="300" height="16" rx="8" className="p1633-box"/>
<rect x="30" y="80" width="150" height="16" rx="8" className="p1633-hi p1633-f2"/>
<text x="350" y="88" className="p1633-t">50.00</text>
<rect x="30" y="110" width="300" height="16" rx="8" className="p1633-box"/>
<rect x="30" y="110" width="75" height="16" rx="8" className="p1633-hi p1633-f2"/>
<text x="350" y="118" className="p1633-t">25.00</text>
<text x="30" y="150" className="p1633-t p1633-f3">contest 1 first, then contest 2</text>
        </svg>
        <div className="p1633-stack">
        <p className="p1633-c p1633-s0">Count the total users: 4 people, the divisor for every contest.</p>
        <p className="p1633-c p1633-s1">Count distinct attendees of contest 1: 2 people.</p>
        <p className="p1633-c p1633-s2">2 out of 4, times 100, gives 50.00. Contest 2 has 1 attendee: 25.00.</p>
        <p className="p1633-c p1633-s3">Sort by percentage from high to low, then by contest id.</p>
        </div>
        <p className="p1633-goal">Goal: report each contest's share of all users, rounded to two decimals, highest share first.</p>
      </div>
    </>
  )
}
