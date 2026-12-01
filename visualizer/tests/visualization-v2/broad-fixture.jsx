import React,{Suspense,lazy} from 'react';
import {createRoot} from 'react-dom/client';
import {VisualizationProvider} from '../../src/context/VisualizationContext.jsx';
import {ChatProvider} from '../../src/context/ChatContext.jsx';
import {ProblemNotesProvider} from '../../src/components/ProblemNotes.jsx';
import {VisualizationProvider as DisplayProvider,VisualizationSettings} from '../../src/components/component_v2/Settings.jsx';
const modules=import.meta.glob('/src/problems/Problem*/index.jsx');
const id=new URLSearchParams(location.search).get('problem')||'1';
const Problem=lazy(modules[`/src/problems/Problem${id}/index.jsx`]||(()=>Promise.reject(new Error(`Missing problem ${id}`))));
class Boundary extends React.Component{
 state={error:null};
 static getDerivedStateFromError(error){return {error};}
 render(){return this.state.error?<p data-test-error>{this.state.error.message}</p>:this.props.children;}
}
createRoot(document.getElementById('root')).render(<VisualizationProvider><ChatProvider><ProblemNotesProvider problem={{number:id,slug:`problem-${id}`,tags:[]}}><DisplayProvider><div id="fixture-controls"><VisualizationSettings supportedControls={[]}/></div><div id="problem-host"><Boundary><Suspense fallback={<p>Loading problem</p>}><Problem/></Suspense></Boundary></div></DisplayProvider></ProblemNotesProvider></ChatProvider></VisualizationProvider>);
