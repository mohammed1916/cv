import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import VirtualCardGrid from './VirtualCardGrid';
import './PrerequisiteDrawer.css';

// Bottom bar that opens a popup drawer with the problem catalogue (including the range navigator).
export default function PrerequisiteDrawer({ open, onOpen, onClose, items, signedIn, onSelect, pro }) {
  const dialog = useRef(null);
  const handle = useRef(null);
  const reduce = useReducedMotion();
  // The bottom fade hints at more content; it goes once the list is scrolled to the end.
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal();
    if (!open && dialog.current.open) { dialog.current.close(); handle.current?.focus(); }
  }, [open]);
  return <>
    <button ref={handle} type="button" className="try-problem-bar" aria-haspopup="dialog" aria-expanded={open}
      aria-label="Try any LeetCode problem" onClick={onOpen}>
      <span className="try-problem-bar-chevron" aria-hidden="true">↑</span>
      <span>Try any LeetCode problem</span>
    </button>
    <dialog ref={dialog} className="prerequisite-drawer" aria-label="Try any LeetCode problem"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      {open && <motion.div className="prerequisite-drawer-surface"
        initial={{ y: reduce ? 0 : '100%', opacity: reduce ? 1 : 0 }} animate={{ y: 0, opacity: 1 }}
        transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 30 }}>
        <div className="prerequisite-drawer-bar">
          <span>TRY ANY LEETCODE PROBLEM</span>
          <button type="button" autoFocus onClick={onClose} aria-label="Close problem list">Close ×</button>
        </div>
        <div className="prerequisite-drawer-body" data-at-end={atEnd}
          onScrollCapture={event => { const el = event.target; if (el.scrollHeight > el.clientHeight) setAtEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 4); }}>
          <div className="prerequisite-drawer-scroll">
            <VirtualCardGrid items={items} pro={pro} signedIn={signedIn} onSelect={problem => { onClose(); onSelect(problem); }} />
          </div>
        </div>
      </motion.div>}
    </dialog>
  </>;
}
