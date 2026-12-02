import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import DesktopSignIn from '../../src/access/DesktopSignIn.jsx';
function Fixture(){const [user,setUser]=useState(null);return <DesktopSignIn access={{user,login:()=>setUser({email:'student@example.edu'}),busy:false,error:''}}/>;}
window.calls=[];
createRoot(document.getElementById('root')).render(<Fixture/>);
