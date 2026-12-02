import {useState} from 'react';
import {accessCall} from './firebase';
export default function DesktopSignIn({access}) {
  const id=new URLSearchParams(window.location.search).get('desktopSignIn');
  const [code,setCode]=useState(''),[busy,setBusy]=useState(false),[done,setDone]=useState(false),[error,setError]=useState('');
  if(!id||!/^[a-f0-9]{64}$/.test(id))return null;
  async function approve(event){event.preventDefault();setBusy(true);setError('');try{await accessCall('desktopApproveSignIn',{id,code:code.trim().toUpperCase()});setDone(true);}catch(e){setError(e.message||'Could not approve sign-in.');}finally{setBusy(false);}}
  function close(){const url=new URL(window.location.href);url.searchParams.delete('desktopSignIn');window.location.assign(url.href);}
  return <div style={{position:'fixed',inset:0,zIndex:2147483647,background:'rgba(0,0,0,.8)',display:'grid',placeItems:'center',padding:20}}>
    <section role="dialog" aria-modal="true" aria-labelledby="desktop-signin-heading" style={{background:'var(--surface,#fff)',color:'var(--text,#111)',padding:28,borderRadius:16,maxWidth:480,width:'100%'}}>
      <h1 id="desktop-signin-heading">Sign in to Visualizer for VS Code</h1>
      {done?<p>Approved. Return to VS Code to finish. You can close this page.</p>:<>
        <p>Approve only if you started this request in your own VS Code window. Enter the eight-character code shown there. Do not approve a request sent to you by someone else.</p>
        {!access.user?<button onClick={access.login} disabled={access.busy}>Sign in with Google</button>:<form onSubmit={approve}>
          <p>Continue as {access.user.email}</p>
          <label>Code from VS Code <input autoComplete="off" value={code} maxLength={8} onChange={e=>setCode(e.target.value.toUpperCase())}/></label>
          <button disabled={busy||!/^[A-F0-9]{8}$/.test(code)}>{busy?'Approving…':'Approve VS Code sign-in'}</button>
        </form>}
        {(error||access.error)&&<p role="alert">{error||access.error}</p>}
      </>}
      <button onClick={close}>{done?'Close':'Cancel'}</button>
    </section>
  </div>;
}
