import { VOWELS } from './algorithm'

// Unique scene for Problem 345: character cells, L/R pointers, vowel and swapped highlights.
// It reads only the frame it is given.
export default function ReverseVowelsScene({ run, step }) {
  const pair = new Set(step.pair ?? [])
  const swapped = new Set(step.swapped)
  return <div className="rv-scene">
    <div className="rv-explain">Two pointers scan inward: left moves to the next vowel, right moves back to the previous vowel, then the pair is swapped.</div>
    <div className="rv-cells" role="list" aria-label="Characters">
      {step.chars.map((ch, idx) => {
        const isVowel = VOWELS.has(ch)
        const isLeft = idx === step.left
        const isRight = idx === step.right
        const cls = ['rv-cell', isVowel ? 'rv-cell--vowel' : 'rv-cell--consonant',
          swapped.has(idx) ? 'rv-cell--swapped' : '', pair.has(idx) ? 'rv-cell--pair' : '',
          isLeft ? 'rv-cell--left' : '', isRight ? 'rv-cell--right' : ''].filter(Boolean).join(' ')
        return <div key={idx} className="rv-slot" role="listitem">
          <span className="rv-pointer">{isLeft && isRight ? 'L/R' : isLeft ? 'L' : isRight ? 'R' : ''}</span>
          <div className={cls} aria-label={`index ${idx} ${ch === ' ' ? 'space' : ch}`}>{ch === ' ' ? '␣' : ch}</div>
          <small>{idx}</small>
        </div>
      })}
    </div>
    <div className="rv-pointers">
      <span className="rv-tag rv-tag--left">left = {step.left ?? '—'}</span>
      <span className="rv-tag rv-tag--right">right = {step.right ?? '—'}</span>
    </div>
    <div className="rv-legend">
      <span><i className="rv-key rv-key--vowel" /> vowel</span>
      <span><i className="rv-key rv-key--consonant" /> consonant</span>
      <span><i className="rv-key rv-key--swapped" /> already swapped</span>
    </div>
    <style>{`
      .rv-scene{display:flex;flex-direction:column;gap:12px;padding:12px}
      .rv-explain{padding:8px 10px;border-left:4px solid #3b82f6;background:#eff6ff;color:#1e3a8a;font-size:12px;border-radius:4px}
      .rv-cells{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:16px 4px}
      .rv-slot{display:flex;flex-direction:column;align-items:center;gap:3px;width:40px}
      .rv-pointer{height:16px;font-size:11px;font-weight:800;color:#b45309}
      .rv-cell{width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700;border:2px solid var(--border,#d1d5db);background:var(--surface,#f9fafb);color:var(--text,#111827)}
      .rv-cell--vowel{background:#dbeafe;border-color:#60a5fa;color:#1e3a8a}
      .rv-cell--swapped{background:#bbf7d0;border-color:#22c55e;color:#14532d}
      .rv-cell--pair{transform:scale(1.12);box-shadow:0 0 0 2px #fbbf24}
      .rv-cell--left{border-width:3px;border-color:#e11d48}
      .rv-cell--right{border-width:3px;border-color:#ea580c}
      .rv-slot small{font-size:11px;color:var(--text-muted,#6b7280)}
      .rv-pointers{display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13px}
      .rv-tag{padding:8px;border-radius:6px;border:1px solid}
      .rv-tag--left{border-color:#e11d48;background:#fff1f2;color:#0f172a;}
      .rv-tag--right{border-color:#ea580c;background:#fff7ed;color:#0f172a;}
      .rv-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:12px}
      .rv-key{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:4px;vertical-align:middle}
      .rv-key--vowel{background:#dbeafe;color:#0f172a;}.rv-key--consonant{background:var(--surface,#f9fafb);border:1px solid #d1d5db}.rv-key--swapped{background:#bbf7d0;color:#0f172a;}
    `}</style>
  </div>
}
