import { FAMILY_CONTRACTS } from './familyContracts.js'
import { useCallback, useRef, useState } from 'react'
import { DEFAULT_SETTINGS, normalizeSettings } from './model.js'
import './visualization.css'
import { VisualSettingsContext as Context, useVisualSettings } from './context.js'
export function VisualizationProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    try { return normalizeSettings(JSON.parse(localStorage.getItem('visualization-v2') || '{}')) } catch { return DEFAULT_SETTINGS }
  });
  const [families,setFamilies]=useState({});
  const registerFamily=useCallback((id,family)=>{
    setFamilies(current=>current[id]===family?current:{...current,[id]:family});
    return ()=>setFamilies(current=>{if(!Object.hasOwn(current,id))return current;const next={...current};delete next[id];return next;});
  },[]);
  const update = patch => setSettings(current => {
    const next = normalizeSettings({ ...current, ...patch });
    try { localStorage.setItem('visualization-v2', JSON.stringify(next)) } catch { /* Session settings still work. */ }
    return next;
  });
  return <Context.Provider value={{ settings, update, families, registerFamily }}>{children}</Context.Provider>
}
export function VisualizationSettings({ supportedControls } = {}) {
  const { settings, update, families = {} } = useVisualSettings();
  const dialog = useRef(null);
  const trigger = useRef(null);
  const mountedControls=new Set(Object.values(families).flatMap(family=>FAMILY_CONTRACTS[family]?.controls??[]));
  const available = key => key === 'explanation' || !supportedControls || supportedControls.includes(key) || mountedControls.has(key);
  if (!update) return null;
  return <><button ref={trigger} type="button" aria-label="Visualization settings" onClick={() => dialog.current.showModal()}>⚙ Visual settings</button>
    <dialog className="viz2-settings" ref={dialog} onClose={() => trigger.current?.focus()} aria-label="Visualization settings">
      <h2>Visualization settings</h2>
      <p>Settings apply to the upgraded shared views visible in this workspace and its supporting visuals. Disabled controls are not implemented by the mounted views. Custom problem-specific drawing keeps its own presentation.</p>
      {Object.keys(families).length>0 && <p aria-label="Upgraded view families">Active shared families: {[...new Set(Object.values(families))].join(', ')}</p>}
      <label>Indices <select disabled={!available('indices')} aria-label="Indices" value={settings.indices} onChange={e => update({ indices: e.target.value })}><option value="below">Below</option><option value="inside">Inside</option><option value="hidden">Hidden</option></select></label>
      {Object.entries({ labels: 'Labels', overlays: 'Segments and pointers', degrees: 'Node degrees', weights: 'Edge weights', motion: 'Animate transitions', explanation: 'Goal before visual' }).map(([key, label]) => <label key={key}><input type="checkbox" disabled={!available(key)} checked={settings[key]} onChange={e => update({ [key]: e.target.checked })} />{label}</label>)}
      <button type="button" onClick={() => update(DEFAULT_SETTINGS)}>Reset settings</button>
      <button type="button" onClick={() => dialog.current.close()}>Close</button>
    </dialog></>
}
export function GoalFirst({ goal, question, children }) {
  const { settings } = useVisualSettings();
  const summary = typeof goal === 'string' ? goal : goal?.summary || question;
  return <div className="viz2-scene">{settings.explanation && summary && <section aria-label="Goal before visual"><strong>Goal</strong><p>{summary}</p>
    {goal?.requirement?.length > 0 && <details><summary>Rules and worked example</summary><ul>{goal.requirement.map((rule, i) => <li key={i}>{rule}</li>)}</ul>{goal.example && <p>{goal.example}</p>}</details>}</section>}{children}</div>
}
