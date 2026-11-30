import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './DockRail.css';

const FLYOUT_WIDTH = 620;

// A panel docked onto the group divider. The tab is compact; clicking it opens the panel's own content in a
// flyout anchored to the tab. The flyout is portalled to the body so no workspace overflow can clip it, and it
// never resizes the workspace panels.
export function RailTab({ title, icon, children, onFloat }) {
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState(null);
  const tab = useRef(null);
  const flyout = useRef(null);

  // Place the flyout above the rail when the tab sits in the lower half of the viewport, otherwise below it.
  // While open, follow the tab every frame: the divider's arrows move the rail without re-rendering this component.
  useLayoutEffect(() => {
    if (!open) return undefined;
    let frame = 0;
    let last = '';
    const place = () => {
      if (tab.current) {
        const rect = tab.current.getBoundingClientRect();
        const above = rect.top > window.innerHeight / 2;
        const left = Math.min(Math.max(8, rect.left), Math.max(8, window.innerWidth - FLYOUT_WIDTH - 8));
        const next = above
          ? { left, bottom: Math.round(window.innerHeight - rect.top + 8), top: undefined, placement: 'above' }
          : { left, top: Math.round(rect.bottom + 8), bottom: undefined, placement: 'below' };
        const key = JSON.stringify(next);
        if (key !== last) {
          last = key;
          setPlace(next);
        }
      }
      frame = requestAnimationFrame(place);
    };
    place();
    return () => cancelAnimationFrame(frame);
  }, [open]);

  // The flyout closes when the user clicks outside it and the tab. The divider is part of the rail,
  // so its arrows and grip keep the flyout open.
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (event) => {
      if (flyout.current?.contains(event.target) || tab.current?.contains(event.target)) return;
      if (event.target.closest?.('[data-dock-rail]')) return;
      setOpen(false);
    };
    document.addEventListener('pointerdown', onDown, true);
    return () => document.removeEventListener('pointerdown', onDown, true);
  }, [open]);

  return (
    <>
      <span className="rail-docked-tab-wrap" onPointerDown={(event) => event.stopPropagation()}>
        <button ref={tab} type="button" className="rail-docked-tab" aria-expanded={open}
          title={`${open ? 'Collapse' : 'Expand'} ${title}`} onClick={() => setOpen(value => !value)}>
          <span className="rail-tab-grip" aria-hidden="true">
            <svg width="8" height="12" viewBox="0 0 8 12" fill="currentColor"><circle cx="2" cy="2" r="1" /><circle cx="6" cy="2" r="1" /><circle cx="2" cy="6" r="1" /><circle cx="6" cy="6" r="1" /><circle cx="2" cy="10" r="1" /><circle cx="6" cy="10" r="1" /></svg>
          </span>
          <span className="rail-tab-icon" aria-hidden="true">{icon}</span>
          <span className="rail-tab-title">{title}</span>
          <span className="rail-tab-open" aria-hidden="true" style={{ transform: open ? 'rotate(180deg)' : 'none' }}>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 6l4 4 4-4" />
            </svg>
          </span>
        </button>
        {/* The chevron floats the panel back out directly, without opening the flyout. */}
        <button type="button" className="rail-tab-float" aria-label={`Float ${title} over the workspace`}
          title={`Float ${title} over the workspace`} onClick={onFloat}>
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 10l4-4 4 4" />
          </svg>
        </button>
      </span>
      {/* React bubbles events through portals, so the flyout stops pointerdown itself; otherwise the divider's
          drag handler captures the pointer and the flyout's buttons and controls never receive their clicks. */}
      {open && place && createPortal(
        <div ref={flyout} className="rail-flyout" data-placement={place.placement} role="dialog" aria-label={title}
          onPointerDown={(event) => event.stopPropagation()}
          style={{ position: 'fixed', left: place.left, top: place.top, bottom: place.bottom, width: FLYOUT_WIDTH, maxWidth: 'min(620px, 90vw)' }}>
          <div className="rail-flyout-bar">
            <span className="rail-flyout-title">{title}</span>
            <button type="button" className="rail-flyout-button" onClick={onFloat}
              title="Float this panel over the workspace again">Float</button>
          </div>
          <div className="rail-flyout-body">{children}</div>
        </div>,
        document.body,
      )}
    </>
  );
}

export default RailTab;
