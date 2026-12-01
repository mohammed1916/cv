import { useSyncExternalStore } from 'react'
import { useVisualSettings } from './context.js'
import { motionPolicy } from './motion.js'
const query='(prefers-reduced-motion: reduce)';
const snapshot=()=>typeof window!=='undefined' && window.matchMedia(query).matches;
const serverSnapshot=()=>true;
const subscribe=notify=>{
  const media=window.matchMedia(query);
  media.addEventListener('change',notify);
  return ()=>media.removeEventListener('change',notify);
};
export function useVisualMotion() {
  const {settings}=useVisualSettings();
  // React to OS changes during playback; the installed Framer hook snapshots only on mount.
  const reduced=useSyncExternalStore(subscribe,snapshot,serverSnapshot);
  return motionPolicy(settings.motion, reduced);
}
