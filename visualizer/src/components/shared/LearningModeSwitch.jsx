import { useLayoutEffect, useRef, useState } from 'react';
import './LearningModeSwitch.css';

// Inline SVG icons: a multi-panel lab for Interactive Lab, a presentation screen with a play mark for
// Guided Walkthrough. Drawn with currentColor so the selected state recolours them with the text.
const ICONS = {
  lab: (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <rect x="3" y="5" width="34" height="30" rx="5" />
      <path d="M20 5V35 M3 17H37" />
      <path d="M7 10H15 M24 9H32 M24 13H29 M24 23H32 M24 27H30" />
      <circle cx="8" cy="26" r="2.5" />
      <circle cx="15" cy="26" r="2.5" />
      <path d="M10.5 26H12.5" />
    </svg>
  ),
  guided: (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <rect x="3" y="5" width="34" height="30" rx="5" />
      <path d="M16 11L27 18L16 25Z" fill="currentColor" stroke="none" />
      <path d="M8 30H32" />
      <circle cx="17" cy="30" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  ),
};

// Last value shown per selector label. The workspace renders a different tree for each mode, so the switch
// remounts on a mode change; starting the thumb at the previous value lets it still slide across.
const lastValue = new Map();

// Segmented selector for the two learning modes. Arrow keys move between modes and select them,
// Home and End jump to the ends. Each button carries a tooltip with its subtitle.
export default function LearningModeSwitch({ label = 'Learning mode', options, value, onChange, className = '', variant = '' }) {
  const buttons = useRef([]);
  const [thumb, setThumb] = useState(null);
  const thumbRef = useRef(null);
  const place = next => { thumbRef.current = next; setThumb(next); };

  // One indicator glides between segments in two phases: it stretches to cover both (leading edge first, with a
  // trail behind), then contracts onto the new segment. The workspace remounts the switch on a mode change, so a
  // fresh mount starts from the previously selected segment (lastValue) and still glides.
  useLayoutEffect(() => {
    const rectOf = v => {
      const node = buttons.current[options.findIndex(option => option.value === v)];
      return node ? { x: node.offsetLeft, width: node.offsetWidth } : null;
    };
    const target = rectOf(value);
    const previous = lastValue.get(label);
    lastValue.set(label, value);
    // Nothing selected: no indicator at all, so no stale highlight is left behind.
    if (!target) { place(null); return undefined; }
    const from = thumbRef.current ?? (previous !== undefined && previous !== value ? rectOf(previous) : null);
    if (!from || from.x === target.x) { place({ ...target, phase: 'rest', animate: false }); return undefined; }
    const dir = target.x > from.x ? 'right' : 'left';
    const left = Math.min(from.x, target.x);
    const span = Math.max(from.x + from.width, target.x + target.width) - left;
    place({ ...from, phase: 'rest', animate: false });
    let timer;
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => {
      place({ x: left, width: span, phase: 'stretch', dir, animate: true });
      timer = setTimeout(() => place({ ...target, phase: 'settle', dir, animate: true }), 120);
    }));
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); };
  }, [value, label, options]);

  // Keep the indicator on its segment when the switch is resized (not on the observer's first call).
  useLayoutEffect(() => {
    const root = buttons.current[0]?.parentElement;
    if (!root || typeof ResizeObserver === 'undefined') return undefined;
    let size = null;
    const observer = new ResizeObserver(([entry]) => {
      const next = `${Math.round(entry.contentRect.width)}x${Math.round(entry.contentRect.height)}`;
      if (size === null || size === next) { size = next; return; }
      size = next;
      const node = buttons.current[options.findIndex(option => option.value === lastValue.get(label))];
      if (node) place({ x: node.offsetLeft, width: node.offsetWidth, phase: 'rest', animate: false });
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, [label, options]);

  function move(index, next) {
    const target = (index + next + options.length) % options.length;
    buttons.current[target]?.focus();
    onChange(options[target].value);
  }

  function onKeyDown(event, index) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); move(index, 1); }
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); move(index, -1); }
    else if (event.key === 'Home') { event.preventDefault(); buttons.current[0]?.focus(); onChange(options[0].value); }
    else if (event.key === 'End') { event.preventDefault(); buttons.current[options.length - 1]?.focus(); onChange(options[options.length - 1].value); }
  }

  return (
    <div className={`learning-mode-switch${variant ? ` learning-mode-switch--${variant}` : ''}${thumb ? ' has-thumb' : ''} ${className}`.trim()} role="tablist" aria-label={label}>
      {thumb && <span className={`mode-thumb${thumb.animate ? ' is-animated' : ''}`} data-phase={thumb.phase} data-dir={thumb.dir}
        aria-hidden="true" style={{ width: thumb.width, transform: `translateX(${thumb.x}px)` }} />}
      {options.map((option, index) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            ref={node => { buttons.current[index] = node; }}
            type="button"
            className={`mode-button${selected ? ' active' : ''}`}
            data-mode={option.value}
            role="tab"
            aria-selected={selected}
            title={`${option.label}: ${option.subtitle}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(option.value)}
            onKeyDown={event => onKeyDown(event, index)}
          >
            {ICONS[option.icon] || null}
            <span className="mode-content">
              <span className="mode-title">{option.label}</span>
              {option.subtitle && <span className="mode-description">{option.subtitle}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}
