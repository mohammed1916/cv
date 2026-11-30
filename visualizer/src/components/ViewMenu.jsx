import { useEffect, useRef } from 'react';
import ZoomControls from './ZoomControls';
import ThemeToggle from './ThemeToggle';
import LayoutControls from './LayoutControls';
import './ViewMenu.css';

export default function ViewMenu({layoutWidth,onLayoutChange,showTheme=false}) {
  const ref = useRef(null);
  // Tapping anywhere outside the popover, or pressing Escape, closes it.
  useEffect(() => {
    const close = event => { if (ref.current?.open && !ref.current.contains(event.target)) ref.current.open = false; };
    const escape = event => { if (event.key === 'Escape' && ref.current) ref.current.open = false; };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', escape); };
  }, []);
  return <details ref={ref} className="view-menu">
    <summary className="view-menu__summary" aria-label="Settings" title="Settings">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
      </svg>
    </summary>
    <div className="view-menu__popover">
      <span className="layout-label">Zoom</span>
      <ZoomControls embedded />
      <LayoutControls layoutWidth={layoutWidth} onChange={onLayoutChange} />
      {showTheme && <>
        <span className="layout-label">Theme</span>
        <ThemeToggle />
      </>}
    </div>
  </details>;
}
