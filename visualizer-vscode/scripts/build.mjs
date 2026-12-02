import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';
const root=fileURLToPath(new URL('../',import.meta.url));
const app=path.resolve(root,'../visualizer');
const require=createRequire(path.join(app,'package.json'));
const {build}=await import(require.resolve('vite'));
const {default:react}=await import(require.resolve('@vitejs/plugin-react'));
const {parse}=require('@babel/parser');
const catalogue=JSON.parse(await fs.readFile(path.join(app,'public/data/leetcodeCatalog.json'),'utf8'));
const quarantine=[];
const entries=[];
for(const item of catalogue.problems){
 const file=path.join(app,`src/problems/Problem${item.number}/index.jsx`);
 try{await fs.access(file);entries.push({...item,file});}catch{quarantine.push({number:item.number,reason:'No source entry'});}
}
await fs.mkdir(path.join(root,'webview/generated'),{recursive:true});
await fs.writeFile(path.join(root,'webview/generated/problems.js'),`export const problems=${JSON.stringify(entries.map(({file,...item})=>item))};\nexport const loaders={${entries.map(item=>`${JSON.stringify(item.number)}:()=>import(${JSON.stringify(item.file)})`).join(',\n')}};`);
const runtimeFile=path.join(app,'src/playground/runtime/runtimeClient.js');
await build({
 configFile:false,root,base:'./',publicDir:false,
 plugins:[{
  name:'vscode-runtime-and-source-diagnostics',enforce:'pre',
  async transform(source,id){
   if(id===runtimeFile){return `import InlineRuntimeWorker from './runtimeWorker.js?worker&inline';\n`+source.replace("new Worker(new URL('./runtimeWorker.js', import.meta.url), { type: 'module' })",'new InlineRuntimeWorker()');}
   if(id.startsWith(path.join(app,'src/problems/'))&&/\.[jt]sx?$/.test(id)){
    try{parse(source,{sourceType:'module',plugins:['jsx','typescript']});}
    catch(error){
     const reason=`This visualizer cannot be loaded: existing source syntax error in ${path.relative(app,id)} (${error.loc?.line}:${error.loc?.column}).`;
     quarantine.push({file:path.relative(app,id),reason: error.message});
     // Keep catalogue discoverable, but fail visibly rather than silently substituting another algorithm.
     return `export default function UnavailableVisualizer(){throw new Error(${JSON.stringify(reason)})}`;
    }
   }
  }
 },react()],
 resolve:{alias:{'@visualizer':path.join(app,'src'),'react':path.join(app,'node_modules/react'),'react-dom':path.join(app,'node_modules/react-dom')},dedupe:['react','react-dom']},
 build:{outDir:path.join(root,'dist'),emptyOutDir:true,manifest:true,minify:false,rollupOptions:{input:path.join(root,'webview/main.jsx')},chunkSizeWarningLimit:2000},
 worker:{format:'iife'}
});
const {DEFAULT_PLAYGROUND_CODE}=await import(path.join(app,'src/playground/runtime/defaultCode.js'));
await fs.writeFile(path.join(root,'dist/playground-example.js'),DEFAULT_PLAYGROUND_CODE);
await fs.writeFile(path.join(root,'dist/build-report.json'),JSON.stringify({catalogue:catalogue.problems.length,bundled:entries.length,quarantine},null,2));
console.log(`Bundled ${entries.length} catalogue entries; ${quarantine.length} source diagnostics in dist/build-report.json.`);

const {PYTHON_TRACER_SOURCE}=await import(path.join(app,'src/playground/runtime/python/pythonTracerSource.js'));
const {DEFAULT_PYTHON_CODE}=await import(path.join(app,'src/playground/runtime/python/defaultPythonCode.js'));
await fs.writeFile(path.join(root,'dist/python-example.py'),DEFAULT_PYTHON_CODE);
const runner=`import sys, json, contextlib, io
request=json.load(sys.stdin)
__trace_source=request['source']
__trace_input_json=json.dumps(request.get('input'))
__trace_entry_json=json.dumps(request.get('entry'))
__trace_max_frames=request.get('maxFrames',240)
class DiscardOutput:
    def write(self, value): return len(value)
    def flush(self): pass
with contextlib.redirect_stdout(DiscardOutput()), contextlib.redirect_stderr(DiscardOutput()):
    exec(${JSON.stringify(PYTHON_TRACER_SOURCE)})
sys.stdout.write(__trace_result_json)
`;
await fs.writeFile(path.join(root,'dist/python-runner.py'),runner);
