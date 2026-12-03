import { useId, useState } from 'react';

// Step-based chapters, not invented video timestamps. Keyboard focus shows the same preview as hover.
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
  return <div className="chapter-timeline">
    <div className="chapter-timeline__track" onPointerMove={event => {
      const bounds = event.currentTarget.getBoundingClientRect();
      setHover(Math.max(0, Math.min(max, Math.round((event.clientX - bounds.left) / bounds.width * max))));
    }} onPointerLeave={() => setHover(null)}>
      {(hover !== null || focused) && step && <div id={id} role="tooltip" className="chapter-timeline__preview" style={{ '--preview-position': `${max ? shown / max * 100 : 0}%` }}><small>Step {shown + 1} of {steps.length} · {step.chapter}</small><strong>{step.title}</strong><span>{step.narration}</span></div>}
      <input type="range" min="0" max={max} value={Math.min(index, max)} disabled={!steps.length} aria-label={label} aria-valuetext={step ? `${index + 1}: ${steps[index]?.title}` : 'No steps'} aria-describedby={hover !== null || focused ? id : undefined} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onChange={event => onSeek(Number(event.target.value))} />
      <div className="chapter-timeline__marks" aria-hidden="true">{(steps.length <= 40 ? steps.map((_, i) => i) : chapters.map(chapter => chapter.index)).map(i => <i key={i} data-reached={i <= index} style={{ left: `${max ? i / max * 100 : 0}%` }} />)}</div>
    </div>
    {showChapters && <div className="chapter-timeline__chapters">{chapters.map(chapter => <button key={chapter.index} onClick={() => onSeek(chapter.index)}>{chapter.title}</button>)}</div>}
  </div>;
}
