// Motion shared by the guided navigation: the inline stage bar and the header capsule it docks into.
// Both render with the same layoutId, so Framer Motion animates one element between the two places.
export const NAV_LAYOUT_ID = 'guided-stage-nav';

// Spring for card expansion and layout changes; the reduced-motion variant is instant.
export const CARD_SPRING = { type: 'spring', stiffness: 420, damping: 38 };
export const INSTANT = { duration: 0 };

// Shutter slide for approaches: enters from the side the learner moved toward.
export const SHUTTER_TRANSITION = { duration: 0.32, ease: [0.22, 1, 0.36, 1] };

export const shutterVariants = {
  enter: direction => ({ y: direction > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { y: 0, opacity: 1 },
  exit: direction => ({ y: direction > 0 ? '-100%' : '100%', opacity: 0 }),
};
