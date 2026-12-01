import { useEffect, useId } from 'react'
import { useVisualSettings } from './context.js'
import { useVisualMotion } from './useVisualMotion.js'
import { FAMILY_CONTRACTS } from './familyContracts.js'
import './adoption.css'

export function useAdoptedView(family, register = true) {
  const {settings,registerFamily}=useVisualSettings();
  const id=useId();
  const motion=useVisualMotion();
  useEffect(()=>{
    if(register && registerFamily) return registerFamily(id,family);
  },[id,family,register,registerFamily]);
  return {settings,motion,attributes:{'data-component-v2':family,'data-v2-indices':settings.indices,'data-v2-labels':String(settings.labels),'data-v2-overlays':String(settings.overlays),'data-v2-weights':String(settings.weights),'data-v2-motion':motion.enabled?'on':'off'},contract:FAMILY_CONTRACTS[family]};
}
export function useAdoptedReducedMotion(){return !useVisualMotion().enabled;}
