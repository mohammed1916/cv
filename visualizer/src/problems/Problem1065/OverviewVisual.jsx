export default function OverviewVisual() {
  return (
    <div className="ov-1065" role="img" aria-label="A text with word matches highlighted as spans; each start and end index pair is listed in order">
      <style>{`
        .ov-1065 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1065 .span { animation: ov1065-s 4s ease-in-out infinite; }
        .ov-1065 .s2 { animation-delay: 1.3s; }
        .ov-1065 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1065-s { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1065 .span { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="34" fontSize="13" fill="var(--text)">t h i n g s</text>
        <rect className="span" x="14" y="16" width="56" height="26" rx="5" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <rect className="span s2" x="86" y="16" width="70" height="26" rx="5" fill="none" stroke="#b45309" strokeWidth="2" />
        <text x="14" y="72" fontSize="11" fill="var(--text-dim)">spans: [0,2] [2,4] …</text>
        <text x="14" y="92" fontSize="11" fill="var(--text-dim)">overlapping matches are all kept</text>
      </svg>
      <p className="cap">For each word, find every occurrence in the text; sort the spans by start, then by end.</p>
    </div>
  );
}
