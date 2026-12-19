import { useEffect, useLayoutEffect, useRef, useState, useId } from 'react';
import { createPortal } from 'react-dom';
import ZoomControls from './ZoomControls';
import ThemeToggle from './ThemeToggle';
import LayoutControls from './LayoutControls';
import { usePrerequisitesEnabled, setPrerequisitesEnabled } from '../config/featureFlags.js';
import './ViewMenu.css';

function PrerequisitesSwitch() {
  const enabled = usePrerequisitesEnabled();
  return <label className="layout-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
    <span>Prerequisites</span>
    <input type="checkbox" role="switch" aria-label="Prerequisites" checked={enabled} onChange={e => setPrerequisitesEnabled(e.target.checked)} />
  </label>;
}

export default function ViewMenu({layoutWidth,onLayoutChange,showTheme=false,children=null}) {
  const ref = useRef(null);
  const popover = useRef(null);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ left: 8, top: 56, width: 280, maxHeight: 400 });
  const id = useId();
  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const rect = ref.current?.querySelector('summary').getBoundingClientRect();
      if (!rect) return;
      const width = Math.min(230, window.innerWidth - 16);
      const top = Math.max(8, Math.min(rect.bottom + 8, window.innerHeight - 160));
      setPosition({ left: Math.max(8, Math.min(rect.right - width, window.innerWidth - width - 8)), top, width, maxHeight: window.innerHeight - top - 8 });
    };
    place();
    popover.current?.querySelector('button')?.focus({ preventScroll: true });
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => { window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true); };
  }, [open]);
  // Tapping anywhere outside the popover, or pressing Escape, closes it.
  useEffect(() => {
    // Dialogs opened from inside the menu (for example WebMCP setup) belong to it, so using them keeps the menu open.
    const close = event => { if (ref.current?.open && !ref.current.contains(event.target) && !popover.current?.contains(event.target) && !event.target.closest?.('.playground-dialog')) ref.current.open = false; };
    const escape = event => { if (event.key === 'Escape' && ref.current?.open) { ref.current.open = false; ref.current.querySelector('summary')?.focus(); } };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', escape); };
  }, []);
  return <details ref={ref} className="view-menu" onToggle={event => setOpen(event.currentTarget.open)}>
    <summary className="view-menu__summary" aria-label="Settings" title="Settings" aria-expanded={open} aria-controls={id}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
      </svg>
    </summary>
    {open && createPortal(<div ref={popover} id={id} className="view-menu__popover" role="region" aria-label="View settings" style={position}>
      <span className="layout-label">Zoom</span>
      <ZoomControls embedded />
      <LayoutControls layoutWidth={layoutWidth} onChange={onLayoutChange} />
      {showTheme && <>
        <span className="layout-label">Theme</span>
        <ThemeToggle />
      </>}
      <PrerequisitesSwitch />
      {children}
    </div>, document.body)}
  </details>;
}
