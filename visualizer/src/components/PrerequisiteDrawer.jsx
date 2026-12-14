import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Blind75Catalogue from './Blind75Catalogue';
import './PrerequisiteDrawer.css';

// Home-page track buttons. Each one opens its own popup drawer with that track's problem list
// (LeetCode, Blind 75, NeetCode 150). tracks: [{ id, label, items }].
export default function PrerequisiteDrawer({ open, onOpen, onClose, tracks, signedIn, onSelect, pro }) {
  const dialog = useRef(null);
  const handle = useRef(null);
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState(tracks[0]?.id);
  const active = tracks.find(track => track.id === activeId) ?? tracks[0];
  // Every track opens the same catalogue UI (a centred card modal); a track only supplies its own list.
  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal();
    if (!open && dialog.current.open) { dialog.current.close(); handle.current?.focus(); }
  }, [open]);
  return <>
    <div className="track-open-bar" role="group" aria-label="Problem tracks">
      {tracks.map(track => <button key={track.id} ref={track.id === tracks[0].id ? handle : undefined} type="button"
        className="try-problem-bar" aria-haspopup="dialog" aria-expanded={open && activeId === track.id}
        aria-label={`Open ${track.label}`} onClick={() => { setActiveId(track.id); onOpen(); }}>
        <span className="try-problem-bar-chevron" aria-hidden="true">↑</span>
        <span>{track.label}</span>
      </button>)}
    </div>
    <dialog ref={dialog} className="prerequisite-drawer prerequisite-drawer--modal" aria-label={active?.label}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      {open && active && <motion.div className="prerequisite-drawer-surface prerequisite-drawer-surface--modal"
        initial={{ y: reduce ? 0 : 12, opacity: reduce ? 1 : 0 }} animate={{ y: 0, opacity: 1 }}
        transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 30 }}>
        <Blind75Catalogue title={active.label} items={active.items} pro={pro} onClose={onClose}
          onSelect={problem => { onClose(); onSelect(problem); }} />
      </motion.div>}
    </dialog>
  </>;
}
