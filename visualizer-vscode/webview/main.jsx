import React,{useState,useEffect,useRef,Suspense,lazy} from 'react';
import {createRoot} from 'react-dom/client';
import {VisualizationProvider as SceneProvider,useVisualizationContext} from '@visualizer/context/VisualizationContext.jsx';
import {ChatProvider} from '@visualizer/context/ChatContext.jsx';
import {ProblemNotesProvider} from '@visualizer/components/ProblemNotes.jsx';
import {VisualizationProvider,VisualizationSettings} from '@visualizer/components/component_v2/Settings.jsx';
import {runVisualizationSource} from '@visualizer/playground/runtime/runtimeClient.js';
import {compilePythonTrace,createDefaultPythonBindings} from '@visualizer/playground/runtime/python/compilePythonTrace.js';
import PythonTraceControls from '@visualizer/playground/PythonTraceControls.jsx';
import '@visualizer/playground/RuntimePlayground.css';
import VisualizationCanvas from '@visualizer/playground/renderers/VisualizationCanvas.jsx';
import {DEFAULT_PLAYGROUND_CODE} from '@visualizer/playground/runtime/defaultCode.js';
import {problems,loaders} from './generated/problems.js';
import {bridge} from './bridge.js';
import '@visualizer/index.css';
import './style.css';
class Boundary extends React.Component{
 state={error:null};static getDerivedStateFromError(error){return {error};}
 render(){return this.state.error?<section role="alert"><h2>Visualizer unavailable</h2><p>{this.state.error.message}</p></section>:this.props.children;}
}
const components=new Map();
function getProblem(id){if(!components.has(id))components.set(id,lazy(loaders[id]));return components.get(id);}
function App(){
 const [access,setAccess]=useState({signedIn:false,allowedProblems:[],playground:false,validUntil:0}),[authorized,setAuthorized]=useState(null),[signInCode,setSignInCode]=useState(''),[now,setNow]=useState(Date.now());
 const signedIn=access.signedIn&&access.validUntil>now;
 const visualContext=useVisualizationContext();
 const saved=bridge.getState();
 const [mode,setMode]=useState(saved.mode||'catalogue'),[id,setId]=useState(saved.id||'53'),[query,setQuery]=useState('');
 const [run,setRun]=useState(null),[frame,setFrame]=useState(0),[playing,setPlaying]=useState(false),[running,setRunning]=useState(false);
 const [error,setError]=useState(''),[trusted,setTrusted]=useState(false),[sourceName,setSourceName]=useState('');
 const [pythonInput,setPythonInput]=useState('{"prices":[7,1,5,3,6,4]}'),[pythonEntry,setPythonEntry]=useState(''),[trace,setTrace]=useState(null),[bindings,setBindings]=useState({}),[provider,setProvider]=useState('local');
 const [question,setQuestion]=useState('Explain the goal and intuition, then explain the current visual.'),[includeEditor,setIncludeEditor]=useState(false);
 const [answer,setAnswer]=useState(''),[busy,setBusy]=useState(false),[draftId,setDraftId]=useState(null);
 const active=useRef(null);
 const problem=problems.find(p=>p.number===id)||problems[0];
 const canOpen=signedIn&&access.allowedProblems.includes(problem.number)&&authorized?.number===problem.number&&authorized.validUntil>now;
 const Problem=canOpen?getProblem(problem.number):null;
 async function execute(message){
  active.current?.abort();const controller=new AbortController();active.current=controller;
  setMode('playground');setRunning(true);setPlaying(false);setError('');setSourceName(message.name);setRun(null);setTrace(null);
  try{const result=await runVisualizationSource(message.source,{signal:controller.signal,timeoutMs:2000,maxFrames:240});if(!controller.signal.aborted){setRun(result);setFrame(0);}}
  catch(e){if(!controller.signal.aborted)setError(e.message);}
  finally{if(active.current===controller){active.current=null;setRunning(false);}}
 }
 useEffect(()=>{
  const receive=event=>{
   const m=event.data;if(!m||typeof m!=='object')return;
   if(m.type==='access'){setAccess(m.access);setAuthorized(prior=>prior&&m.access.signedIn&&m.access.allowedProblems.includes(prior.number)?{...prior,validUntil:m.access.validUntil}:null);setSignInCode('');if(!m.access.signedIn||!m.access.playground){active.current?.abort();setRun(null);setTrace(null);setPlaying(false);setRunning(false);}}
   if(m.type==='signInCode')setSignInCode(m.code);
   if(m.type==='problemAuthorized')setAuthorized(m);
   if(m.type==='run')execute(m);
   if(m.type==='pythonStart'){const previous=active.current;active.current=null;previous?.abort();setMode('playground');setRunning(true);setRun(null);setTrace(null);setError('');setSourceName(m.name);}
   if(m.type==='pythonResult'){const b=createDefaultPythonBindings(m.trace);setBindings(b);setTrace(m.trace);setRun(compilePythonTrace(m.trace,b));setFrame(0);setPlaying(false);setRunning(false);}
   if(m.type==='pythonCancelled')setRunning(false);
   if(m.type==='trust')setTrusted(m.trusted);
   if(m.type==='error'){setError(m.message);setBusy(false);setRunning(false);}
   if(m.type==='aiStart'){setAnswer('');setBusy(true);setDraftId(null);}
   if(m.type==='aiChunk')setAnswer(text=>text+m.text);
   if(m.type==='aiDone'){setBusy(false);setDraftId(m.draftId||null);if(m.cancelled)setAnswer(text=>text+'\n[Request cancelled]');}
  };
  window.addEventListener('message',receive);bridge.post({type:'ready'});
  return()=>{window.removeEventListener('message',receive);active.current?.abort();};
 },[]);
 useEffect(()=>{const clock=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(clock);},[]);
 useEffect(()=>{setAuthorized(null);if(signedIn&&mode==='catalogue'&&access.allowedProblems.includes(id))bridge.post({type:'openProblem',number:id});},[id,mode,signedIn,access.tier]);
 useEffect(()=>{if(!signedIn){active.current?.abort();setRun(null);setTrace(null);setPlaying(false);setBusy(false);}},[signedIn]);
 useEffect(()=>{bridge.setState({mode,id});},[mode,id]);
 useEffect(()=>{if(!playing)return;const timer=setInterval(()=>setFrame(i=>{if(i>=(run?.frames.length||1)-1){setPlaying(false);return i;}return i+1;}),750);return()=>clearInterval(timer);},[playing,run]);
 const scene=run?.frames[frame]?.scene;
 function ask(){
  let context=mode==='catalogue'?JSON.stringify({problem:{number:problem.number,title:problem.title,tags:problem.tags},step:visualContext.currentStep,state:visualContext.problemState,note:visualContext.currentStep?'Published algorithm frame':'This scene has not published a current frame.'}):JSON.stringify({frame,totalFrames:run?.frames.length,scene:scene||null});
  if(context.length>16000){setError('The visible scene exceeds the AI context limit. Choose a smaller input or ask without scene context.');return;}
  setBusy(true);setAnswer('');setDraftId(null);setError('');bridge.post({type:'ask',prompt:question,context,includeEditor,provider,...(mode==='catalogue'?{problemId:problem.number}:{})});
 }
 const matches=problems.filter(p=>`${p.number} ${p.title} ${(p.tags||[]).join(' ')}`.toLowerCase().includes(query.toLowerCase()));
 if(!signedIn)return <div className="extension-shell"><h1>Sign in to Visualizer</h1><p>Use your Visualizer Google account. Problem access follows your verified plan. Execution stays local; account verification requires a connection.</p><button onClick={()=>bridge.post({type:'signIn'})}>Sign in with browser</button><button onClick={()=>bridge.post({type:'refreshAccess'})}>Retry verification</button>{signInCode&&<p role="status">Enter this code on the website: <strong>{signInCode}</strong><button onClick={()=>bridge.post({type:'signOut'})}>Cancel sign-in</button></p>}{error&&<p role="alert">{error}</p>}</div>;
 return <div className="extension-shell">
  <header className="extension-toolbar"><strong>Visualizer · {access.tier}</strong><button onClick={()=>bridge.post({type:'signOut'})}>Sign out</button><button onClick={()=>bridge.post({type:'plans'})}>Plans</button><button onClick={()=>bridge.post({type:'refreshAccess'})}>Refresh access</button><button onClick={()=>setMode('catalogue')} aria-pressed={mode==='catalogue'}>LeetCode</button><button onClick={()=>setMode('playground')} aria-pressed={mode==='playground'}>Code playground</button><VisualizationSettings/></header>
  {!trusted&&<p className="extension-notice">Browsing is available. Trust the workspace to run editor code or request AI.</p>}
  {error&&<p role="alert">{error}<button onClick={()=>setError('')}>Dismiss</button></p>}
  {mode==='catalogue'?<>
   <section className="catalogue-picker"><label>Find a problem <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Number, title or topic"/></label><label>Problem <select aria-label="Problem" value={id} onChange={e=>{visualContext.clearStep();setId(e.target.value);}}>{!matches.some(p=>p.number===id)&&<option value={id}>{problem.number}. {problem.title}</option>}{matches.slice(0,200).map(p=><option key={p.number} value={p.number}>{p.number}. {p.title}</option>)}</select></label><small>{matches.length} matches; showing up to 200. Narrow the search to find any bundled problem.</small></section>
   <main className="problem-stage"><h1>{problem.number}. {problem.title}</h1>{!canOpen?<p role="status">{access.allowedProblems.includes(problem.number)?'Verifying problem access…':'This problem requires an active Pro plan. Open Plans, then refresh access after upgrading.'}</p>:<ProblemNotesProvider key={id} problem={problem}><Boundary key={id}><Suspense fallback={<p>Loading visualizer…</p>}><Problem/></Suspense></Boundary></ProblemNotesProvider>}</main>
  </>:!access.playground?<main><h1>Code playground</h1><p>Your current plan does not include the playground. Open Plans to upgrade.</p></main>:<main className="playground-stage"><h1>Code in the editor. Watch it here.</h1><p>JavaScript uses the existing viz API in a local worker. Python runs through your local interpreter and traces functions or Solution methods. Native Python has your normal filesystem and network access; run code you trust.</p><div className="extension-actions"><button onClick={()=>bridge.post({type:'newExample'})}>New example in editor</button><button onClick={()=>bridge.post({type:'newExample',language:'python'})}>New Python example</button><button disabled={!trusted} onClick={()=>bridge.post({type:'runEditor',input:pythonInput,entry:pythonEntry})}>Run active editor</button><button disabled={!trusted||running} onClick={()=>execute({source:DEFAULT_PLAYGROUND_CODE,name:'Bundled example'})}>Preview bundled example</button><button disabled={!running} onClick={()=>{active.current?.abort();bridge.post({type:'cancelRun'});setRunning(false);}}>Stop</button></div><details><summary>Python input and visual bindings</summary><PythonTraceControls entryValue={pythonEntry} onEntryChange={setPythonEntry} inputValue={pythonInput} onInputChange={setPythonInput} variables={trace?.variables||[]} bindings={bindings} onBindingsChange={b=>{setBindings(b);if(trace){setRun(compilePythonTrace(trace,b));setFrame(0);}}} disabled={running}/></details><p role="status">{running?'Running…':sourceName}</p>{run&&<><div className="extension-playback"><button onClick={()=>setPlaying(!playing)}>{playing?'Pause':'Play'}</button><input aria-label="Playground frame" type="range" min="0" max={Math.max(0,run.frames.length-1)} value={frame} onChange={e=>{setPlaying(false);setFrame(Number(e.target.value));}}/><span>{frame+1}/{run.frames.length}</span></div><p>{run.frames[frame]?.message}</p><VisualizationCanvas scene={scene}/></>}</main>}
  <details className="extension-ai"><summary>Ask AI · code and visual context</summary><p>Local Ollama runs on the extension host. VS Code models may use a cloud provider. Nothing is sent until you click Ask. Code proposals open as unsaved files; they are never applied or executed automatically.</p><label>AI provider <select value={provider} onChange={e=>setProvider(e.target.value)}><option value="local">Local Ollama</option><option value="vscode">VS Code model providers</option></select></label><label>Question<textarea value={question} onChange={e=>setQuestion(e.target.value)} maxLength={4000}/></label><label><input type="checkbox" checked={includeEditor} onChange={e=>setIncludeEditor(e.target.checked)}/> Include active editor selection, or the document when nothing is selected (32,000-character limit)</label><div className="extension-actions"><button disabled={!trusted||busy||!question.trim()} onClick={ask}>Ask</button><button disabled={!busy} onClick={()=>bridge.post({type:'cancelAI'})}>Cancel</button>{draftId&&<button onClick={()=>bridge.post({type:'openDraft',id:draftId})}>Open code proposal for review</button>}</div><pre aria-live="polite">{answer}</pre></details>
 </div>;
}
createRoot(document.getElementById('root')).render(<SceneProvider><ChatProvider><VisualizationProvider><App/></VisualizationProvider></ChatProvider></SceneProvider>);
