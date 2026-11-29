import { createContext } from 'react';

// Carries a problem's story guide (edge cases and similar facts) to the Problem notes panel.
// The guide no longer renders as its own "Story" panel above the visualizer.
export const StoryGuideContext = createContext(null);
