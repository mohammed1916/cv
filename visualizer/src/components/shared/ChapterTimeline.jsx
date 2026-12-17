import { useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const PREVIEW_WIDTH = 320;
const EDGE = 8;

// Step-based chapters, not invented video timestamps. Each chapter is a segment whose width follows its step count.
// The fill and thumb glide to the current step. Keyboard focus shows the same preview as hover.
// The preview is portalled to <body> and positioned from the track, so no scroll container can clip it.
export default function ChapterTimeline({ steps, index, onSeek, showChapters = true, label = 'Learning timeline' }) {
  const [hover, setHover] = useState(null);
  const [focused, setFocused] = useState(false);
  const [pointerX, setPointerX] = useState(null);
  const [anchor, setAnchor] = useState(null);
  const trackRef = useRef(null);
  const previewRef = useRef(null);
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
  // The label above the bar follows the step under the pointer.
  const current = steps[Math.min(shown, max)];
  const pct = max ? Math.min(index, max) / max * 100 : 0;
  const visible = (hover !== null || focused) && Boolean(step);

  // Place the preview above the track, centred on the pointer (or the current step when focused), clamped to the viewport.
  useLayoutEffect(() => {
    if (!visible || !trackRef.current) return;
    const bounds = trackRef.current.getBoundingClientRect();
    const x = pointerX ?? bounds.left + (max ? shown / max : 0) * bounds.width;
    const half = PREVIEW_WIDTH / 2;
    const left = Math.max(EDGE + half, Math.min(window.innerWidth - EDGE - half, x));
    setAnchor({ left, top: bounds.top });
  }, [visible, shown, pointerX, max]);

  return <div className="chapter-timeline">
    <div className="chapter-timeline__now" aria-live="polite">{current ? <><strong>{current.chapter}</strong> · {current.title}</> : 'No steps'}</div>
    <div ref={trackRef} className="chapter-timeline__track" onPointerMove={event => {
      const bounds = event.currentTarget.getBoundingClientRect();
      setPointerX(event.clientX);
      setHover(Math.max(0, Math.min(max, Math.round((event.clientX - bounds.left) / bounds.width * max))));
    }} onPointerLeave={event => {
      // Moving onto the preview itself keeps it open so its text can be scrolled.
      if (previewRef.current?.contains(event.relatedTarget)) return;
      setHover(null); setPointerX(null);
    }}>
      <div className="chapter-timeline__bar" aria-hidden="true">
        {segments.map((segment, i) => <span key={segment.index} className="chapter-timeline__segment" data-current={index >= segment.index && index <= segment.end} data-tone={i % 2} style={{ flexGrow: segment.end - segment.index + 1 }} title={segment.title} />)}
        <span className="chapter-timeline__fill" style={{ width: `${pct}%` }} />
        <span className="chapter-timeline__thumb" style={{ left: `${pct}%` }} />
      </div>
      <input type="range" min="0" max={max} value={Math.min(index, max)} disabled={!steps.length} aria-label={label} aria-valuetext={step ? `${index + 1}: ${steps[index]?.title}` : 'No steps'} aria-describedby={visible ? id : undefined} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onChange={event => onSeek(Number(event.target.value))} />
    </div>
    {visible && anchor && createPortal(
      <div ref={previewRef} id={id} role="tooltip" className="chapter-timeline__preview" style={{ left: anchor.left, top: anchor.top }}
        onPointerLeave={() => { setHover(null); setPointerX(null); }}>
        <div className="chapter-timeline__preview-head">
          <small>Step {shown + 1} of {steps.length}</small>
          <span className="chapter-timeline__preview-chapter">{step.chapter}</span>
        </div>
        <strong>{step.title}</strong>
        <span className="chapter-timeline__preview-body">{step.narration}</span>
      </div>,
      document.body)}
    {showChapters && <div className="chapter-timeline__chapters">{chapters.map(chapter => <button key={chapter.index} onClick={() => onSeek(chapter.index)}>{chapter.title}</button>)}</div>}
  </div>;
}
