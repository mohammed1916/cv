import {
  useLayoutEffect,
  useEffect,
  useRef,
  useState,
} from "react";

import { createPortal } from "react-dom";
import "./FloatingPanel.css";
import PanelScaleControl from "./PanelScaleControl";

export default function FloatingPanel({
  title = "Panel",
  children,
  collapsedBar = null,
  defaultPosition = null,
  defaultSize = { width: 460, height: 180 },
  storageKey = "floating-playback-size.v2",
  // Panels with a railKey dock onto the group divider instead of the lumino dock. onRailDrop(side) runs when
  // the panel is released over the divider; side is 'left' or 'right' of the central handle.
  railKey = null,
  onRailDrop = null,
  // The side of the slider this panel docks to from its Minimize button ('left' or 'right').
  railSide = 'left',
  // When true, the panel collapses to its one-line collapsedBar (for example, as soon as playback starts).
  collapseWhen = false,
  // Set false when the owner brings the panel back itself, so the header offers no dock action.
  allowDock = true,
  // When given, the header shows an anchor button that calls this to return the panel to its owner.
  onDock = null,
  // Optional explanation shown under the controls (borderless), toggled by an info button beside collapse.
  info = null,
  infoLabel = "explanation",
}) {
  const panelRef = useRef(null);
  const [host] = useState(() => document.createElement('div'));
  const [docked, setDocked] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [barHidden, setBarHidden] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    if (collapseWhen) setCollapsed(true);
  }, [collapseWhen]);
  const [canDock, setCanDock] = useState(false);
  const undockRef = useRef(null);
  useLayoutEffect(() => {
    document.body.appendChild(host);
    const frame = requestAnimationFrame(() => setCanDock(Boolean(document.querySelector('.lumino-dock-container'))));
    return () => { cancelAnimationFrame(frame); undockRef.current?.(); host.remove(); };
  }, [host]);
  const dockPanel = (side = 'bottom', workspace = document.querySelector('.lumino-dock-container')) => {
    if (!workspace) return;
    workspace.dispatchEvent(new CustomEvent('cpviz-dock-panel', { detail: {
      host, title, side, done: (undock) => { undockRef.current = undock; setDocked(true); setCollapsed(false); },
    } }));
  };
  useEffect(() => {
    const restore = () => setCollapsed(false);
    host.addEventListener('cpviz-restore-panel', restore);
    return () => host.removeEventListener('cpviz-restore-panel', restore);
  }, [host]);
  const floatPanel = () => {
    undockRef.current?.(); undockRef.current = null; setDocked(false);
  };
  const dragState = useRef(null);
  const resizeState = useRef(null);

  const [position, setPosition] = useState(null);
  const [isPinned, setIsPinned] = useState(false);
  const [controlScale, setControlScale] = useState(100);
  const [infoOpen, setInfoOpen] = useState(() => {
    try { return window.localStorage.getItem(`${storageKey}.info`) !== "off"; } catch { return true; }
  });
  useEffect(() => {
    try { window.localStorage.setItem(`${storageKey}.info`, infoOpen ? "on" : "off"); } catch { /* storage unavailable */ }
  }, [infoOpen, storageKey]);
  const showInfo = Boolean(info) && infoOpen;
  // The zoom control stays hidden until the resizer is pressed or dragged,
  // then shows for 3 seconds after the last interaction.
  const [scaleVisible, setScaleVisible] = useState(false);
  const scaleTimerRef = useRef(null);
  // Show and hold (no timer) while the resizer or slider is in use.
  const holdScale = () => {
    clearTimeout(scaleTimerRef.current);
    setScaleVisible(true);
  };
  // Start the 3-second countdown to hide it again.
  const releaseScale = () => {
    clearTimeout(scaleTimerRef.current);
    scaleTimerRef.current = setTimeout(() => setScaleVisible(false), 3000);
  };
  useEffect(() => () => clearTimeout(scaleTimerRef.current), []);

  const [size, setSize] = useState(() => {
    try {
      const stored = JSON.parse(
        window.localStorage.getItem(storageKey),
      );

      if (
        stored?.width >= 220 &&
        stored?.height >= 92
      ) {
        // Migrate the previous oversized default; preserve custom dimensions.
        return stored.width === 560 && stored.height === 260 ? defaultSize : stored;
      }
    } catch {
      // Ignore invalid persisted values.
    }

    return defaultSize;
  });

  useLayoutEffect(() => {
    if (position) {
      return;
    }

    const node = panelRef.current;

    if (!node) {
      return;
    }

    const rect = node.getBoundingClientRect();

    setPosition(
      defaultPosition ?? {
        x: Math.max(
          8,
          (window.innerWidth - rect.width) / 2,
        ),
        y: Math.max(
          8,
          window.innerHeight - rect.height - 84,
        ),
      },
    );
  }, [position, defaultPosition]);

  useLayoutEffect(() => {
    try {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify(size),
      );
    } catch {
      // Storage can be unavailable.
    }
  }, [size, storageKey]);

  const clampToViewport = (point) => {
    const node = panelRef.current;

    if (!node) {
      return point;
    }

    const rect = node.getBoundingClientRect();  

    return {
      x: Math.min(
        Math.max(point.x, 8),
        Math.max(8, window.innerWidth - rect.width - 8),
      ),
      y: Math.min(
        Math.max(point.y, 8),
        Math.max(8, window.innerHeight - rect.height - 8),
      ),
    };
  };

  const handlePointerDown = (event) => {
    if (
      docked || isPinned ||
      event.target.closest("button, input, select, textarea, label, a, [role='slider']") ||
      event.target.closest(".floating-panel-resizer")
    ) {
      return;
    }

    const node = panelRef.current;

    if (!node) {
      return;
    }

    const rect = node.getBoundingClientRect();

    dragState.current = {
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
    };
    // Show the divider's drop zones as soon as the drag starts, not only once the pointer is over them.
    if (railKey) {
      const rail = document.querySelector('[data-dock-rail]');
      if (rail) rail.dataset.dragging = railKey;
    }

    event.currentTarget.setPointerCapture(
      event.pointerId,
    );
  };

  // Which side of the group divider the pointer is over, or null. Highlights the divider while dragging.
  const railSideAt = (event) => {
    const rail = document.querySelector('[data-dock-rail]');
    if (!rail || !railKey) return null;
    const r = rail.getBoundingClientRect();
    const inside = event.clientX >= r.left && event.clientX <= r.right
      && event.clientY >= r.top - 10 && event.clientY <= r.bottom + 10;
    return inside ? (event.clientX < (r.left + r.right) / 2 ? 'left' : 'right') : null;
  };

  const handlePointerMove = (event) => {
    if (!dragState.current) {
      return;
    }
    const side = railSideAt(event);
    dragState.current.drop = side;
    const rail = document.querySelector('[data-dock-rail]');
    if (rail && railKey) rail.dataset.dropActive = side || '';

    setPosition(
      clampToViewport({
        x:
          event.clientX -
          dragState.current.offsetX,
        y:
          event.clientY -
          dragState.current.offsetY,
      }),
    );
  };

  const handlePointerUp = (event) => {
    if (!dragState.current) {
      return;
    }

    const drop = dragState.current.drop;
    dragState.current = null;
    const rail = document.querySelector('[data-dock-rail]');
    if (rail) {
      rail.dataset.dropActive = '';
      delete rail.dataset.dragging;
    }
    if (drop && onRailDrop) {
      onRailDrop(drop);
      return;
    }

    if (
      event.currentTarget.hasPointerCapture(
        event.pointerId,
      )
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId,
      );
    }
  };

  const startResize = (event) => {
    event.preventDefault();
    event.stopPropagation();
    holdScale();

    const node = panelRef.current;

    if (!node) {
      return;
    }

    const rect = node.getBoundingClientRect();

    resizeState.current = {
      pointerId: event.pointerId,

      startX: event.clientX,
      startY: event.clientY,

      startWidth: rect.width,
      startHeight: rect.height,

      panelLeft: rect.left,
      panelTop: rect.top,
    };

    event.currentTarget.setPointerCapture(
      event.pointerId,
    );

    document.body.classList.add(
      "resizing-playback",
    );
  };

  const handleResizeMove = (event) => {
    if (!resizeState.current) {
      return;
    }

    const {
      startX,
      startY,
      startWidth,
      startHeight,
      panelLeft,
      panelTop,
    } = resizeState.current;

    const deltaX = event.clientX - startX;
    const deltaY = event.clientY - startY;

    const maxWidth = Math.max(
      220,
      window.innerWidth - panelLeft - 8,
    );

    const maxHeight = Math.max(
      92,
      window.innerHeight - panelTop - 8,
    );

    const nextWidth = Math.min(
      Math.max(
        220,
        startWidth + deltaX,
      ),
      maxWidth,
    );

    const nextHeight = Math.min(
      Math.max(
        92,
        startHeight + deltaY,
      ),
      maxHeight,
    );

    setSize({
      width: nextWidth,
      height: nextHeight,
    });
  };

  const stopResize = (event) => {
    if (!resizeState.current) {
      return;
    }

    resizeState.current = null;
    releaseScale();

    if (
      event.currentTarget.hasPointerCapture(
        event.pointerId,
      )
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId,
      );
    }

    document.body.classList.remove(
      "resizing-playback",
    );
  };

  const isPlaybackPanel =
    title === "Playback Controls";

  return createPortal(
    <div
      ref={panelRef}
      className={[
        "floating-panel",
        docked ? "is-docked" : "",
        collapsed ? "collapsed" : "",
        isPinned ? "pinned" : "",
        "has-size-control",
        showInfo ? "has-info" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        ...(position
          ? {
            top: position.y,
            left: position.x,
          }
          : {}),

        width: size.width,

        height: collapsed
          ? undefined
          : size.height,

        "--playback-ui-scale":
          controlScale / 100,
      }}
    >
      <div
        className="floating-panel-handle"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <span
          className="floating-panel-grip"
          aria-hidden="true"
        >
          :::
        </span>

        {collapsed && collapsedBar ? collapsedBar : (
          <span className="floating-panel-title">
            {title}
          </span>
        )}

        {!collapsed && railKey && onRailDrop && <button type="button" className="floating-panel-pin floating-panel-anchor" onClick={() => onRailDrop(railSide)} title="Minimize: move this panel onto the divider slider as a tab" aria-label="Minimize panel">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" focusable="false"><line x1="5" y1="12" x2="19" y2="12" /></svg>
        </button>}
        {!collapsed && onDock && <button type="button" className="floating-panel-pin floating-panel-anchor" onClick={onDock} aria-label="Dock panel back into the page" title="Dock back into the page">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <circle cx="12" cy="5" r="2.2" /><line x1="12" y1="7.2" x2="12" y2="20" /><line x1="8" y1="11" x2="16" y2="11" />
            <path d="M5 13.5C5 17.5 8.1 20 12 20C15.9 20 19 17.5 19 13.5" /><polyline points="3.2 15.2 5 13.2 7 15" /><polyline points="17 15 19 13.2 20.8 15.2" />
          </svg>
        </button>}
        {!collapsed && canDock && allowDock && <button type="button" className="floating-panel-pin floating-panel-anchor" onClick={() => docked ? floatPanel() : dockPanel()} title={docked ? 'Float panel over workspace' : 'Dock panel into the workspace panels'} aria-label={docked ? 'Float panel over workspace' : 'Dock panel into the workspace panels'}>
          {docked ? (
            /* Float: a window lifted off the page, with an up arrow. */
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <rect x="7" y="3" width="14" height="11" rx="2" /><path d="M3 9v10a2 2 0 0 0 2 2h10" /><polyline points="11 10 14 7 17 10" />
            </svg>
          ) : (
            /* Dock: anchor. */
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <circle cx="12" cy="5" r="2.2" /><line x1="12" y1="7.2" x2="12" y2="20" /><line x1="8" y1="11" x2="16" y2="11" />
              <path d="M5 13.5C5 17.5 8.1 20 12 20C15.9 20 19 17.5 19 13.5" /><polyline points="3.2 15.2 5 13.2 7 15" /><polyline points="17 15 19 13.2 20.8 15.2" />
            </svg>
          )}
        </button>}
        {!collapsed && <span className="floating-panel-menu">
          <button type="button" className="floating-panel-pin" aria-label="Panel options" aria-expanded={menuOpen} title="Panel options" onClick={() => setMenuOpen(open => !open)}>⋯</button>
          {menuOpen && <span className="floating-panel-menu-list" role="menu">
            <button type="button" role="menuitem" onClick={() => { setIsPinned(current => !current); setMenuOpen(false); }}>{isPinned ? 'Unpin panel' : 'Pin panel'}</button>
            <button type="button" role="menuitem" onClick={() => { setBarHidden(hidden => !hidden); setMenuOpen(false); }}>{barHidden ? 'Show controls' : 'Hide controls'}</button>
            {!docked && <button type="button" role="menuitem" onClick={() => { setSize(defaultSize); setControlScale(100); setMenuOpen(false); }}>Reset to compact size</button>}
          </span>}
        </span>}

        {info && <button type="button" className={`floating-panel-pin floating-panel-anchor floating-panel-info-toggle${infoOpen ? " is-on" : ""}`}
          aria-pressed={infoOpen} aria-label={`${infoOpen ? "Hide" : "Show"} ${infoLabel}`} title={`${infoOpen ? "Hide" : "Show"} ${infoLabel}`}
          onClick={() => setInfoOpen(open => !open)}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
            <circle cx="12" cy="12" r="9" /><line x1="12" y1="11" x2="12" y2="16.5" /><circle cx="12" cy="7.5" r=".6" fill="currentColor" />
          </svg>
        </button>}

        <button
          type="button"
          className="floating-panel-collapse"
          onClick={() => {
            if (docked) host.dispatchEvent(new CustomEvent('cpviz-collapse-panel', { bubbles: true, detail: { collapsed: true } }));
            else setCollapsed(current => !current);
          }}
          aria-label={
            collapsed
              ? "Expand panel"
              : "Collapse panel"
          }
        >
          {collapsed ? "▲" : "▼"}
        </button>
      </div>

      {!collapsed && (
        <div className="floating-panel-body">
          {children}
        </div>
      )}

      {showInfo && <div className="floating-panel-info">{info}</div>}

      {!collapsed && !barHidden && (
          <div
            className={`floating-panel-scale-area${docked || scaleVisible ? " is-visible" : ""}`}
            aria-hidden={!(docked || scaleVisible)}
            onPointerEnter={() => scaleVisible && holdScale()}
            onPointerLeave={() => scaleVisible && releaseScale()}
            onFocus={holdScale}
            onBlur={releaseScale}
          >
            <PanelScaleControl
              value={controlScale}
              onChange={setControlScale}
              label="Panel zoom"
              ariaLabel="Playback controls panel zoom"
            />
          </div>
        )}

      {!collapsed && !docked && !barHidden && (
        <div
          className="floating-panel-resizer"
          role="separator"
          aria-label="Resize panel"
          aria-orientation="both"
          onPointerDown={startResize}
          onPointerMove={handleResizeMove}
          onPointerUp={stopResize}
          onPointerCancel={stopResize}
        />
      )}
    </div>, host
  );
}
