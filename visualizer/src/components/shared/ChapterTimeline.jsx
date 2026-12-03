import { useId, useState } from 'react';

// Step-based chapters, not invented video timestamps. Each chapter is a segment whose width follows its step count.
// The fill and thumb glide to the current step. Keyboard focus shows the same preview as hover.
export default function ChapterTimeline({ steps, index, onSeek, showChapters = true, label = 'Learning timeline' }) {
  const [hover, setHover] = useState(null);
  const [focused, setFocused] = useState(false);
  const id = useId();
  const max = Math.max(0, steps.length - 1);
  const shown = hover ?? index;
  const step = steps[shown];
  const chapters = steps.reduce((all, item, i) => {
    if (!i || item.chapter !== steps[i - 1].chapter) all.push({ index: i, title: item.chapter || item.title });
    return all;
  }, []);
  const segments = chapters.map((chapter, i) => ({
    ...chapter,
    end: i + 1 < chapters.length ? chapters[i + 1].index - 1 : steps.length - 1,
  }));
  // The label above the bar follows the step under the pointer, so the scroll box never needs room for a popup.
  const current = steps[Math.min(shown, max)];
  const pct = max ? Math.min(index, max) / max * 100 : 0;
  return <div className="chapter-timeline">
    <div className="chapter-timeline__now" aria-live="polite">{current ? <><strong>{current.chapter}</strong> · {current.title}</> : 'No steps'}</div>
    <div className="chapter-timeline__track" onPointerMove={event => {
      const bounds = event.currentTarget.getBoundingClientRect();
      setHover(Math.max(0, Math.min(max, Math.round((event.clientX - bounds.left) / bounds.width * max))));
    }} onPointerLeave={() => setHover(null)}>
      {(hover !== null || focused) && step && <div id={id} role="tooltip" className="chapter-timeline__preview" style={{ '--preview-position': `${max ? shown / max * 100 : 0}%` }}><small>Step {shown + 1} of {steps.length} · {step.chapter}</small><strong>{step.title}</strong><span>{step.narration}</span></div>}
      <div className="chapter-timeline__bar" aria-hidden="true">
        {segments.map((segment, i) => <span key={segment.index} className="chapter-timeline__segment" data-current={index >= segment.index && index <= segment.end} data-tone={i % 2} style={{ flexGrow: segment.end - segment.index + 1 }} title={segment.title} />)}
        <span className="chapter-timeline__fill" style={{ width: `${pct}%` }} />
        <span className="chapter-timeline__thumb" style={{ left: `${pct}%` }} />
      </div>
      <input type="range" min="0" max={max} value={Math.min(index, max)} disabled={!steps.length} aria-label={label} aria-valuetext={step ? `${index + 1}: ${steps[index]?.title}` : 'No steps'} aria-describedby={hover !== null || focused ? id : undefined} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onChange={event => onSeek(Number(event.target.value))} />
    </div>
    {showChapters && <div className="chapter-timeline__chapters">{chapters.map(chapter => <button key={chapter.index} onClick={() => onSeek(chapter.index)}>{chapter.title}</button>)}</div>}
  </div>;
}
