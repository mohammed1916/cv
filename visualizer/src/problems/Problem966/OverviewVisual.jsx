export default function OverviewVisual() {
  return (
    <div className="ov-966" role="img" aria-label="A query word is corrected by trying three matches in order: exact, then ignoring case, then ignoring vowels">
      <style>{`
        .ov-966 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-966 .lvl { animation: ov966-l 4.5s ease-in-out infinite; }
        .ov-966 .l2 { animation-delay: 1.5s; } .ov-966 .l3 { animation-delay: 3s; }
        .ov-966 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov966-l { 0%, 100% { opacity: 0.3; } 20%, 30% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-966 .lvl { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="22" fontSize="12" fill="var(--text)">query: "KiTe"</text>
        <text className="lvl" x="14" y="50" fontSize="11" fill="var(--primary)">1. exact match</text>
        <text className="lvl l2" x="14" y="72" fontSize="11" fill="var(--primary)">2. same letters, ignore case</text>
        <text className="lvl l3" x="14" y="94" fontSize="11" fill="var(--primary)">3. ignore vowels</text>
      </svg>
      <p className="cap">Try the three rules in order; the first list that gives a match wins.</p>
    </div>
  );
}
