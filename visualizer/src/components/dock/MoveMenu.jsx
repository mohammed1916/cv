import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./MoveMenu.css";

const SIDES = [
  { side: "top", arrow: "▲", label: "Above" },
  { side: "bottom", arrow: "▼", label: "Below" },
  { side: "left", arrow: "◀", label: "Left of" },
  { side: "right", arrow: "▶", label: "Right of" },
];

// Panel move popover: each target is a box whose four diagonal edge zones dock the
// panel on that side; "Group with" puts it in the target's tab group.
export default function MoveMenu({ title, disabled = false, disabledReason, targets, onMove }) {
  const [open, setOpen] = useState(false);
  const [groupOpen, setGroupOpen] = useState(false);
  const [hint, setHint] = useState(null);
  const [pos, setPos] = useState(null);
  const trigger = useRef(null);
  const popover = useRef(null);

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const r = trigger.current.getBoundingClientRect();
      const width = 248;
      setPos({ top: r.bottom + 6, left: Math.max(8, Math.min(r.right - width, window.innerWidth - width - 8)) });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const close = () => { setOpen(false); setGroupOpen(false); setHint(null); };
    const onPointer = (e) => {
      if (!popover.current?.contains(e.target) && !trigger.current?.contains(e.target)) close();
    };
    const onKey = (e) => {
      if (e.key === "Escape") { close(); trigger.current?.focus(); }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", close, true);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", close, true);
    };
  }, [open]);

  const choose = (side, id) => {
    setOpen(false);
    setGroupOpen(false);
    setHint(null);
    onMove(side, id);
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="local-dock-move"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`Move ${title}`}
        title={disabled ? disabledReason : `Move ${title}`}
        disabled={disabled || targets.length === 0}
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden="true">💠</span> <span aria-hidden="true">▾</span>
      </button>
      {open && pos && createPortal(
        <div ref={popover} className="dock-move-popover" role="dialog" aria-label={`Move ${title}`} style={pos}>
          <div className="dock-move-label">Dock next to</div>
          {targets.map(({ id, title: name }) => (
            <div key={id} className="dock-move-box">
              <span className="dock-move-name">{name}</span>
              {SIDES.map(({ side, label }) => (
                <button
                  key={side}
                  type="button"
                  className={`dock-move-zone dock-move-zone--${side}`}
                  aria-label={`${label} ${name}`}
                  onPointerEnter={() => setHint(`${id}:${side}`)}
                  onPointerLeave={() => setHint(null)}
                  onFocus={() => setHint(`${id}:${side}`)}
                  onBlur={() => setHint(null)}
                  onClick={() => choose(side, id)}
                />
              ))}
              {SIDES.map(({ side, arrow, label }) => (
                <span
                  key={side}
                  aria-hidden="true"
                  className={`dock-move-edge dock-move-edge--${side}${hint === `${id}:${side}` ? " is-active" : ""}`}
                >
                  {arrow}
                  {hint === `${id}:${side}` && <span className="dock-move-tip">{label} {name}</span>}
                </span>
              ))}
            </div>
          ))}
          <div className="dock-move-divider" />
          <div className="dock-move-group" onPointerEnter={() => setGroupOpen(true)} onPointerLeave={() => setGroupOpen(false)}>
            <button
              type="button"
              className="dock-move-group-trigger"
              aria-haspopup="menu"
              aria-expanded={groupOpen}
              onClick={() => setGroupOpen((v) => !v)}
              onKeyDown={(e) => { if (e.key === "ArrowRight") setGroupOpen(true); }}
            >
              <span><span aria-hidden="true">⧉</span> Group with</span>
              <span aria-hidden="true">▸</span>
            </button>
            {groupOpen && (
              <div className={`dock-move-sub${pos.left + 248 + 190 > window.innerWidth ? " dock-move-sub--flip" : ""}`} role="menu">
                {targets.map(({ id, title: name }) => (
                  <button key={id} type="button" role="menuitem" className="dock-move-sub-item" onClick={() => choose("tab", id)}>
                    {name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
