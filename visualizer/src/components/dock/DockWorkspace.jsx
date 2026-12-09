import { trackEvent } from '../../analytics/client';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import {
  createLayout,
  findGroup,
  ids,
  insert,
  move,
  remove,
  update,
  visible,
} from "./layout";

import "./DockWorkspace.css";
import { minimizeMotion } from "./minimizeMotion";
import ScrollHints from "./ScrollHints";
import MoveMenu from "./MoveMenu";

// Move stable DOM hosts, never React portal destinations.
// Inputs, editors, playback state, scroll state, etc. survive
// regrouping, collapsing, restoring, and maximizing.
function HostSlot({ host, parking, active }) {
  const slot = useRef(null);

  useLayoutEffect(() => {
    if (!host || !slot.current) return undefined;

    const element = slot.current;
    const storage = parking.current;

    element.appendChild(host);

    return () => {
      if (storage && host.parentNode === element) {
        storage.appendChild(host);
      }
    };
  }, [host, parking]);

  return <div ref={slot} className="local-dock-slot" hidden={!active}>
    <ScrollHints host={host} active={active} />
  </div>;
}

function Split({ node, children, resize, group = false, onPreset, animating = false, railLeft = null, railRight = null }) {
  const root = useRef(null);
  const drag = useRef(null);

  const horizontal = node.axis === "horizontal";

  const change = (value) => {
    resize(node.key, Math.max(0.08, Math.min(0.92, value)));
  };

  // Group split (the top-level divider between the upper and lower groups): a collapsed side gets a progressive blur.
  const groupState = !group ? "" : node.ratio <= 0.2 ? " is-upper-collapsed" : node.ratio >= 0.8 ? " is-lower-collapsed" : "";

  return (
    <div ref={root} className={`local-dock-split ${node.axis}${group ? " is-group" : ""}${groupState}${animating ? " is-animating" : ""}`}>
      <div className="local-dock-branch" style={{ flex: `${node.ratio} 1 0` }}>
        {children[0]}
      </div>

      <div
        className="local-dock-divider"
        data-dock-rail={group ? "" : undefined}
        role="separator"
        tabIndex={0}
        aria-label="Resize panels"
        aria-orientation={horizontal ? "vertical" : "horizontal"}
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={Math.round(node.ratio * 100)}
        onKeyDown={(event) => {
          if (
            [
              "ArrowLeft",
              "ArrowUp",
              "ArrowRight",
              "ArrowDown",
              "Home",
              "End",
            ].includes(event.key)
          ) {
            event.preventDefault();

            change(
              event.key === "Home"
                ? 0.08
                : event.key === "End"
                  ? 0.92
                  : node.ratio +
                    (["ArrowLeft", "ArrowUp"].includes(event.key)
                      ? -0.03
                      : 0.03),
            );
          }
        }}
        onPointerDown={(event) => {
          if (event.button !== 0) return;

          event.preventDefault();

          event.currentTarget.setPointerCapture(event.pointerId);

          drag.current = root.current.getBoundingClientRect();
        }}
        onPointerMove={(event) => {
          const rect = drag.current;

          if (!rect) return;

          change(
            horizontal
              ? (event.clientX - rect.left) / rect.width
              : (event.clientY - rect.top) / rect.height,
          );
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
      >
        {group && <div className="local-dock-rail-zone local-dock-rail-zone--left" data-rail-zone="left">{railLeft}</div>}
        {group && (
          <div className="local-dock-group-controls">
            <button type="button" className="local-dock-group-button" aria-label="Expand the lower group"
              title="Expand the lower group: Algorithm state and Solution code" onClick={() => onPreset(0.15)}
              onPointerDown={(event) => event.stopPropagation()}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10l4-4 4 4" /></svg>
            </button>
            <span className="local-dock-group-grip" aria-hidden="true" title="Double-click to restore the balanced 35:65 layout"
              onDoubleClick={() => onPreset(0.35)}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="5" cy="5" r="1.2" /><circle cx="11" cy="5" r="1.2" /><circle cx="5" cy="8" r="1.2" /><circle cx="11" cy="8" r="1.2" /><circle cx="5" cy="11" r="1.2" /><circle cx="11" cy="11" r="1.2" /></svg>
            </span>
            <button type="button" className="local-dock-group-button" aria-label="Expand the upper group"
              title="Expand the upper group: Problem and Input & examples" onClick={() => onPreset(0.85)}
              onPointerDown={(event) => event.stopPropagation()}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>
            </button>
          </div>
        )}
        {group && <div className="local-dock-rail-zone local-dock-rail-zone--right" data-rail-zone="right">{railRight}</div>}
      </div>

      <div
        className="local-dock-branch"
        style={{ flex: `${1 - node.ratio} 1 0` }}
      >
        {children[1]}
      </div>
    </div>
  );
}

function PanelShelfIcon({ title = '' }) {
  const label = title.toLowerCase();
  const path = /code|solution/.test(label) ? 'm8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16'
    : /story|narrat/.test(label) ? 'M12 5C9 3 5 3 3 4v15c3-1 6-1 9 1m0-15c3-2 7-2 9-1v15c-3-1-6-1-9 1V5'
    : /why|how|reason/.test(label) ? 'M9 18h6m-5 3h4M8 14a6 6 0 1 1 8 0l-1 2H9l-1-2'
    : 'M4 4h16v16H4zM4 9h16M9 9v11';
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>;
}

// Picture-in-picture icon for Float in a panel header.
function FloatPanelIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <rect x="11" y="11" width="8" height="5" rx="1" fill="currentColor" />
    </svg>
  );
}

// Anchor icon for Dock, shown while a panel floats.
function DockPanelIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="5" r="2.2" />
      <line x1="12" y1="7.2" x2="12" y2="20" />
      <line x1="8" y1="11" x2="16" y2="11" />
      <path d="M5 13.5C5 17.5 8.1 20 12 20C15.9 20 19 17.5 19 13.5" />
      <polyline points="3.2 15.2 5 13.2 7 15" />
      <polyline points="17 15 19 13.2 20.8 15.2" />
    </svg>
  );
}

function MaximizeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RestoreSizeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Group split: the upper and lower groups share one divider. Its ratio is remembered per browser.
const GROUP_RATIO_KEY = "cpviz.labSplitRatio";
const BALANCED_RATIO = 0.35;

function readGroupRatio() {
  try {
    const value = Number(window.localStorage.getItem(GROUP_RATIO_KEY));
    return value >= 0.15 && value <= 0.85 ? value : BALANCED_RATIO;
  } catch {
    return BALANCED_RATIO;
  }
}

export default function DockWorkspace({ panels, onPanelReady, initialCollapsed = [], focusPanel = null, groupSplit = false, railLeft = null, railRight = null, floatingIds = [], onFloatToggle = null, panelActions = null }) {
  const container = useRef(null);
  const parking = useRef(null);

  const records = useRef(new Map());
  const ready = useRef(onPanelReady);

  const external = useRef(new Map());
  const serial = useRef(0);

  const flights = useRef(new Map());
  const opening = useRef(new Map());
  const openingAnimations = useRef(new Set());

  const [tree, setTree] = useState(null);
  const [groupAnimating, setGroupAnimating] = useState(false);
  const groupApplied = useRef(false);
  // Apply the remembered (or balanced 35:65) ratio once, when the first layout tree exists.
  useEffect(() => {
    if (!groupSplit || !tree || tree.type !== "split" || groupApplied.current) return;
    groupApplied.current = true;
    const ratio = readGroupRatio();
    setTree((current) => (current && current.type === "split" ? update(current, current.key, (value) => ({ ...value, ratio })) : current));
  }, [groupSplit, tree]);
  // Keep collapse stable: the external-panel effect must only release its
  // hosts on unmount, not whenever docking or resizing changes the tree.
  const treeRef = useRef(null);

  useLayoutEffect(() => {
    treeRef.current = tree;
  }, [tree]);

  const [hidden, setHidden] = useState(() => new Set(initialCollapsed));

  useLayoutEffect(() => {
    for (const [id, from] of opening.current) {
      const panel = container.current?.querySelector(`[data-dock-tab="${CSS.escape(id)}"]`)?.closest('.local-dock-group');
      opening.current.delete(id);
      if (!panel || window.matchMedia('(prefers-reduced-motion: reduce)').matches) continue;
      const to = panel.getBoundingClientRect();
      if (!to.width || !to.height) continue;
      const animation = panel.animate([
        { transform: `translate(${from.left-to.left}px, ${from.top-to.top}px) scale(${from.width/to.width}, ${from.height/to.height})`, opacity: 0, borderRadius: '28px' },
        { transform: 'translate(0, 0) scale(1, 1)', opacity: 1, borderRadius: '8px' },
      ], { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
      panel.style.transformOrigin = 'top left';
      openingAnimations.current.add(animation);
      const cleanup = () => { panel.style.transformOrigin = ''; openingAnimations.current.delete(animation); };
      animation.onfinish = cleanup;
      animation.oncancel = cleanup;
    }
  }, [hidden]);

  const [dragged, setDragged] = useState(null);

  // The source tab can disappear when dropped into the shelf; do not depend
  // on that tab surviving long enough to receive dragend.
  useEffect(() => {
    const finish = () => setDragged(null);
    const cancel = event => { if (event.key === 'Escape') finish(); };
    window.addEventListener('dragend', finish);
    window.addEventListener('drop', finish);
    window.addEventListener('keydown', cancel);
    return () => {
      window.removeEventListener('dragend', finish);
      window.removeEventListener('drop', finish);
      window.removeEventListener('keydown', cancel);
    };
  }, []);

  const [entries, setEntries] = useState(new Map());

  const [minimizing, setMinimizing] = useState(new Set());

  // Stores the GROUP key rather than a panel id.
  //
  // A group may contain multiple tabs. Maximizing the group means
  // those tabs remain available while the group fills the workspace.
  const [maximizedGroupKey, setMaximizedGroupKey] = useState(null);

  const signature = JSON.stringify(panels);
  const savedVisibility = useRef(null);
  useEffect(() => {
    if (focusPanel) {
      setHidden(current => {
        if (savedVisibility.current === null) savedVisibility.current = new Set(current);
        return new Set(JSON.parse(signature).map(panel=>panel.id).filter(id=>id!==focusPanel));
      });
    } else if (savedVisibility.current !== null) {
      setHidden(savedVisibility.current);
      savedVisibility.current = null;
    }
  }, [focusPanel, signature]);


  useLayoutEffect(() => {
    ready.current = onPanelReady;
  }, [onPanelReady]);

  const exitMaximize = useCallback(() => {
    setMaximizedGroupKey(null);
  }, []);

  const toggleMaximize = useCallback((groupKey) => {
    setMaximizedGroupKey((current) => (current === groupKey ? null : groupKey));
  }, []);

  // Escape restores the normal dock layout.
  useEffect(() => {
    if (!maximizedGroupKey) return undefined;

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;

      event.preventDefault();
      exitMaximize();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [maximizedGroupKey, exitMaximize]);

  const collapse = useCallback(
    (id, collapsed = true) => {
      const commit = () => {
        trackEvent('panel_toggle', { panel_type: ['visual', 'code', 'reasoning', 'story'].includes(id) ? id : 'other', visible: !collapsed });
        setHidden((current) => {
          const next = new Set(current);

          if (collapsed) {
            next.add(id);
          } else {
            next.delete(id);
          }

          return next;
        });
      };

      if (flights.current.has(id)) {
        if (collapsed) return;

        flights.current.get(id)();
        flights.current.delete(id);

        setMinimizing((current) => {
          const next = new Set(current);
          next.delete(id);
          return next;
        });
      }

      const workspace = container.current;

      const source = workspace
        ?.querySelector(`[data-dock-tab="${CSS.escape(id)}"]`)
        ?.closest(".local-dock-group");

      if (!collapsed) {
        const button = workspace?.querySelector(`[data-restore-panel="${CSS.escape(id)}"]`);
        if (button) opening.current.set(id, button.getBoundingClientRect());
      }
      // A background tab has no visible content to animate. Hiding it must
      // not animate the different tab currently displayed in its group.
      const isActiveTab = source?.querySelector(`[data-dock-tab="${CSS.escape(id)}"]`)?.getAttribute('aria-selected') === 'true';
      if (!collapsed || !source || !isActiveTab) {
        commit();
        return;
      }

      // If the user collapses the active panel while its group
      // is maximized, leave maximize mode first.
      setMaximizedGroupKey((current) => {
        const group = findGroup(treeRef.current, id);

        return group?.key === current ? null : current;
      });

      setMinimizing((current) => new Set([...current, id]));

      const cancel = minimizeMotion(workspace, source, id, () => {
        flights.current.delete(id);

        commit();

        setMinimizing((current) => {
          const next = new Set(current);
          next.delete(id);
          return next;
        });

        const button = workspace.querySelector(
          `[data-restore-panel="${CSS.escape(id)}"]`,
        );

        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) button?.animate(
          [
            {
              boxShadow: "0 0 0 3px var(--primary)",
              background: "var(--primary)",
            },
            {
              boxShadow: "0 0 0 0px transparent",
              background: "var(--surface2)",
            },
          ],
          {
            duration: 320,
            easing: "ease-out",
          },
        );
      });

      flights.current.set(id, cancel);
    },
    [],
  );

  useEffect(() => {
    const active = flights.current;
    const opening = openingAnimations.current;

    return () => {
      active.forEach((cancel) => cancel());
      active.clear();
      opening.forEach(animation => animation.cancel());
    };
  }, []);

  useLayoutEffect(() => {
    const configs = JSON.parse(signature);

    const inlineStatus =
      configs.some((p) => p.id === "code") &&
      configs.some((p) => p.id === "status");

    const docked = configs.filter((p) => !(inlineStatus && p.id === "status"));

    const allowed = new Set(docked.map((p) => p.id));

    setHidden(
      (current) =>
        new Set(
          [...current].filter(
            (id) => allowed.has(id) || external.current.has(id),
          ),
        ),
    );

    for (const [id, record] of records.current) {
      if (!allowed.has(id)) {
        record.host.remove();
        records.current.delete(id);
      }
    }

    const hosts = {};

    for (const config of docked) {
      let record = records.current.get(config.id);

      if (!record) {
        const host = document.createElement("div");

        host.className = "local-dock-content";

        host.dataset.panelId = config.id;

        record = { host };

        records.current.set(config.id, record);
      }

      record.title = config.title;

      if (config.id === "code" && inlineStatus) {
        if (!record.status) {
          record.status = document.createElement("div");

          record.status.className = "local-dock-status";

          record.status.dataset.panelId = "status";

          record.code = document.createElement("div");

          record.code.className = "local-dock-code";

          record.host.append(record.status, record.code);
        }

        hosts.status = record.status;
        hosts.code = record.code;
      } else {
        hosts[config.id] = record.code || record.host;
      }
    }

    setTree((current) => {
      if (!current) {
        return createLayout(docked);
      }

      let next = current;

      for (const id of ids(current)) {
        if (!allowed.has(id) && !external.current.has(id)) {
          next = remove(next, id);
        }
      }

      for (const config of docked) {
        if (!ids(next).includes(config.id)) {
          next = insert(
            next,
            config.id,
            null,
            config.dockMode?.replace("split-", "") || "right",
            config.ratio,
          );
        }
      }

      return next;
    });

    setEntries(new Map([...records.current, ...external.current]));

    ready.current?.(hosts, {
      applyCollapse: collapse,
    });
  }, [signature, collapse]);

  useEffect(() => {
    const element = container.current;
    const mounted = external.current;

    function dock(event) {
      const { host, title, side = "bottom", done } = event.detail;

      if (
        !host ||
        [...mounted.values()].some((record) => record.host === host)
      ) {
        return;
      }

      const id = `floating:${++serial.current}`;

      mounted.set(id, {
        host,
        title,
      });

      host.classList.add("local-dock-content");

      setMaximizedGroupKey(null);
      setEntries(new Map([...records.current, ...mounted]));

      setTree((current) => insert(current, id, null, side, 0.3));

      const undock = () => {
        if (!mounted.has(id)) return;

        mounted.delete(id);

        setEntries(new Map([...records.current, ...mounted]));

        host.classList.remove("local-dock-content");

        document.body.appendChild(host);

        setTree((current) => remove(current, id));

        collapse(id, false);
      };

      done(undock);
    }

    // A docked floating panel's own collapse button
    // must collapse its layout too.
    function collapseFloating(event) {
      const found = [...mounted].find(([, record]) =>
        record.host.contains(event.target),
      );

      if (found) {
        collapse(found[0], event.detail.collapsed);
      }
    }

    element.addEventListener("cpviz-dock-panel", dock);

    element.addEventListener("cpviz-collapse-panel", collapseFloating);

    return () => {
      element.removeEventListener("cpviz-dock-panel", dock);

      element.removeEventListener("cpviz-collapse-panel", collapseFloating);

      mounted.forEach(({ host }) => {
        host.classList.remove("local-dock-content");

        document.body.appendChild(host);
      });

      mounted.clear();
    };
  }, [collapse]);

  const recordFor = (id) => entries.get(id);

  const layout = visible(tree, hidden);

  // If the maximized group disappears because every panel in it
  // was collapsed/removed, automatically return to the normal layout.
  // Adjusted during render (React's recommended pattern) rather than in an effect.
  if (maximizedGroupKey) {
    const visit = (node) => !!node && (node.type === "split" ? visit(node.first) || visit(node.second) : node.key === maximizedGroupKey);
    if (!visit(layout)) setMaximizedGroupKey(null);
  }

  const relocate = (id, target, side) => {
    // Moving panels while maximized would be visually confusing
    // because the underlying tree changes behind the overlay.
    // Restore the workspace first, then perform the move.
    setMaximizedGroupKey(null);

    setTree((current) => move(current, id, target, side));

    collapse(id, false);
    setDragged(null);
  };

  const restore = (id) => {
    collapse(id, false);

    const record = external.current.get(id);

    record?.host.dispatchEvent(new CustomEvent("cpviz-restore-panel"));

    setTree((current) => {
      const group = findGroup(current, id);

      return group
        ? update(current, group.key, (node) => ({
            ...node,
            active: id,
          }))
        : current;
    });
  };

  function renderNode(node, isRoot = false) {
    if (!node) return null;

    if (node.type === "split") {
      const isGroup = groupSplit && isRoot;
      return (
        <Split
          key={node.key}
          node={node}
          group={isGroup}
          railLeft={isGroup ? railLeft : null}
          railRight={isGroup ? railRight : null}
          animating={isGroup && groupAnimating}
          onPreset={(ratio) => {
            setGroupAnimating(true);
            setTree((current) => update(current, node.key, (value) => ({ ...value, ratio })));
            try {
              window.localStorage.setItem(GROUP_RATIO_KEY, String(ratio));
            } catch {
              // Private browsing can refuse storage; the layout still works for this visit.
            }
            window.setTimeout(() => setGroupAnimating(false), 320);
          }}
          resize={(key, ratio) => {
            if (isGroup) {
              try {
                window.localStorage.setItem(GROUP_RATIO_KEY, String(ratio));
              } catch {
                // Same as above: remembering the split is best effort.
              }
            }
            setTree((current) =>
              update(current, key, (value) => ({
                ...value,
                ratio,
              })),
            );
          }}
        >
          {[renderNode(node.first), renderNode(node.second)]}
        </Split>
      );
    }

    const isMaximized = node.key === maximizedGroupKey;

    const activeTitle = recordFor(node.active)?.title || node.active;

    return (
      <section
        key={node.key}
        className={[
          "local-dock-group",
          "lumino-panel-widget",
          isMaximized ? "local-dock-group-maximized" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        data-dock-group={node.key}
        data-maximized={isMaximized ? "true" : undefined}
      >
        <header className="local-dock-header">
          <span
            className="local-dock-grip"
            aria-hidden="true"
            title={isMaximized ? undefined : `Drag to move ${activeTitle}`}
            draggable={!isMaximized}
            onDragStart={(event) => {
              if (isMaximized) {
                event.preventDefault();
                return;
              }
              event.dataTransfer.setData("application/x-cpviz-panel", node.active);
              event.dataTransfer.effectAllowed = "move";
              setDragged(node.active);
            }}
            onDragEnd={() => setDragged(null)}
          >
            <svg viewBox="0 0 10 16" width="8" height="14" fill="currentColor">
              <circle cx="2.5" cy="3" r="1.5" /><circle cx="7.5" cy="3" r="1.5" />
              <circle cx="2.5" cy="8" r="1.5" /><circle cx="7.5" cy="8" r="1.5" />
              <circle cx="2.5" cy="13" r="1.5" /><circle cx="7.5" cy="13" r="1.5" />
            </svg>
          </span>
          <div
            className="local-dock-tabs"
            role="tablist"
            aria-label="Workspace panels"
          >
            {node.tabs.map((id) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={id === node.active}
                data-dock-tab={id}
                draggable={!isMaximized}
                onDragStart={(event) => {
                  if (isMaximized) {
                    event.preventDefault();
                    return;
                  }

                  event.dataTransfer.setData("application/x-cpviz-panel", id);

                  event.dataTransfer.effectAllowed = "move";

                  setDragged(id);
                }}
                onDragEnd={() => setDragged(null)}
                onClick={() =>
                  setTree((current) =>
                    update(current, node.key, (value) => ({
                      ...value,
                      active: id,
                    })),
                  )
                }
              >
                {recordFor(id)?.title || id}
              </button>
            ))}
          </div>

          <div className="local-dock-header-actions">
            {onFloatToggle && (
              <button
                type="button"
                className="local-dock-float-btn"
                aria-pressed={floatingIds.includes(node.active)}
                aria-label={floatingIds.includes(node.active) ? `Dock ${activeTitle} back into the page` : `Float ${activeTitle} over the page`}
                title={floatingIds.includes(node.active) ? `Dock ${activeTitle} back into the page` : `Float ${activeTitle} over the page`}
                onClick={() => onFloatToggle(node.active)}
              >
                {floatingIds.includes(node.active) ? <DockPanelIcon /> : <FloatPanelIcon />}
              </button>
            )}
            {panelActions?.[node.active]}
            <MoveMenu
              title={activeTitle}
              disabled={isMaximized}
              disabledReason="Restore panel before moving it"
              targets={ids(tree)
                .filter((id) => id !== node.active && !hidden.has(id))
                .map((id) => ({ id, title: recordFor(id)?.title || id }))}
              onMove={(side, target) => relocate(node.active, target, side)}
            />

            {isMaximized && <span className="local-dock-maximized-hint">Esc to restore</span>}
            <button
              type="button"
              className="local-dock-maximize-btn"
              aria-label={
                isMaximized
                  ? `Restore ${activeTitle} to dock layout`
                  : `Maximize ${activeTitle}`
              }
              aria-pressed={isMaximized}
              title={
                isMaximized ? "Restore panel size (Esc)" : "Maximize panel"
              }
              onClick={() => toggleMaximize(node.key)}
            >
              {isMaximized ? <RestoreSizeIcon /> : <MaximizeIcon />}
            </button>

            <button
              type="button"
              className="local-dock-collapse-btn"
              aria-label={`Collapse ${activeTitle}`}
              title="Collapse panel to restore strip"
              onClick={() => collapse(node.active)}
            >
              −
            </button>
          </div>
        </header>

        <div className="local-dock-body">
          {node.tabs.map((id) => (
            <HostSlot
              key={id}
              host={recordFor(id)?.host}
              parking={parking}
              active={id === node.active}
            />
          ))}
        </div>

        {dragged && !isMaximized && (
          <div className="local-dock-zones">
            {["left", "right", "top", "bottom", "tab"].map((side) => (
              <div
                key={side}
                className={`local-dock-zone ${side}`}
                onDragOver={(event) => {
                  event.preventDefault();

                  event.dataTransfer.dropEffect = "move";
                }}
                onDrop={(event) => {
                  event.preventDefault();

                  if (dragged && ids(tree).includes(dragged)) {
                    relocate(dragged, node.active, side);
                  }
                }}
              >
                {side === "tab" ? "Group as tab" : side}
              </div>
            ))}
          </div>
        )}
      </section>
    );
  }

  return (
    <div
      ref={container}
      className={[
        "local-dock-workspace",
        "lumino-dock-container",
        maximizedGroupKey ? "local-dock-has-maximized" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      data-layout-panels={entries.size}
      data-has-maximized={maximizedGroupKey ? "true" : undefined}
    >
      <div className="local-dock-layout">
        {layout ? (
          renderNode(layout, true)
        ) : (
          <p className="local-dock-empty">
            All panels are collapsed. Restore one below.
          </p>
        )}
      </div>

      <footer className={`local-dock-restore ${dragged ? 'is-drop-target' : ''}`} aria-label="Panel visibility"
        onDragOver={event => { if (dragged) { event.preventDefault(); event.dataTransfer.dropEffect = 'move'; } }}
        onDrop={event => { if (dragged) { event.preventDefault(); collapse(dragged); setDragged(null); } }}>
        {dragged && <span className="local-dock-drop-label">Drop here to minimize</span>}
        <div className="local-dock-shelf" aria-label="Toggle workspace panels">
        <span className="local-dock-shelf-label"><PanelShelfIcon /> Panels</span>
        {[...entries.keys()]
          .filter((id) => recordFor(id))
          .map((id) => (
            <button
              type="button"
              key={id}
              data-restore-panel={id}
              className={minimizing.has(id) ? "is-arriving" : !hidden.has(id) ? "is-enabled" : ""}
              aria-label={`${hidden.has(id) || minimizing.has(id) ? "Show" : "Hide"} ${recordFor(id).title}`}
              aria-pressed={!hidden.has(id) && !minimizing.has(id)}
              title={`${hidden.has(id) || minimizing.has(id) ? "Show" : "Hide"} ${recordFor(id).title}`}
              aria-busy={minimizing.has(id)}
              onClick={() => hidden.has(id) || minimizing.has(id) ? restore(id) : collapse(id)}
            >
              <PanelShelfIcon title={recordFor(id).title} />
              <span className="local-dock-shelf-title">{recordFor(id).title}</span>
              <svg className="local-dock-shelf-open" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 14 5-5 5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          ))}

        </div>
        {!maximizedGroupKey && <span className="local-dock-hint">
          Drag a tab or use Move to arrange panels · Drag dividers to resize
        </span>}
      </footer>

      <div ref={parking} hidden />

    </div>
  );
}
