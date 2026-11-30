import { useEffect, useRef } from 'react';
import './induction-button.css';

// Native React button with the supplied induction shader; no iframe or remote scripts.
const FRAGMENT = `precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_arcs;
uniform float u_flash;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),
             mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);
}
float fbm(vec2 p){
  float v=0.0; float a=0.5;
  for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.05+vec2(9.7,3.1); a*=0.5; }
  return v;
}
float sdRBox(vec2 p, vec2 b, float r){
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main(){
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
  float ar = u_res.x / u_res.y;
  vec2 hs = vec2(ar * 0.5 - 0.2, 0.5 - 0.2);
  float d = sdRBox(p, hs, 0.14);
  float t = u_time;
  float hover = clamp(u_arcs / 6.0, 0.0, 1.0);
  vec3 col = vec3(0.039, 0.039, 0.039);
  float plate = 1.0 - smoothstep(-0.004, 0.004, d);
  vec3 plateCol = vec3(0.04, 0.05, 0.055);
  plateCol += vec3(0.014, 0.022, 0.035) * fbm(p * 9.0);
  plateCol += vec3(0.0, 0.25, 0.3) * exp(d * 9.0) * (0.25 + hover * 0.6);
  col = mix(col, plateCol, plate);
  col *= 1.0 + 0.5 * exp(-max(d, 0.0) * 16.0) * (1.0 - plate);
  float a = atan(p.y, p.x);
  vec3 arcCol = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float w = clamp(u_arcs - fi, 0.0, 1.0);
    float n1 = fbm(vec2(a * 2.4 + fi * 11.3, t * (1.6 + fi * 0.27) + fi * 53.1));
    float off = (n1 - 0.5) * (0.11 + u_flash * 0.1);
    float seg = smoothstep(0.35, 0.75, noise(vec2(a * 1.8 + fi * 7.7, t * (0.9 + fi * 0.13) + fi * 19.0)));
    seg = 0.3 + 0.7 * seg;
    float g = 0.0042 / (abs(d + off) + 0.006);
    arcCol += (vec3(0.0, 0.75, 0.9) * g + vec3(0.6, 1.0, 0.95) * g * g * 0.55) * w * seg;
  }
  float outerMask = 1.0 - smoothstep(0.04, 0.15, d);
  col += arcCol * (0.6 + 0.4 * hover) * outerMask;
  float ring = 0.006 / (abs(d) + 0.006);
  col += vec3(0.8, 0.98, 1.0) * ring * u_flash * 1.5 * outerMask;
  col += vec3(0.7, 0.95, 1.0) * u_flash * 0.16 * outerMask;
  gl_FragColor = vec4(col, 1.0);
}`;
export default function InductionButton({ onClick, children = 'Create Visualizer' }) {
  const canvas = useRef(null);
  const energy = useRef({ target: 2.4, flash: 0 });
  useEffect(() => {
    const node = canvas.current;
    const gl = node.getContext('webgl', { alpha: false, antialias: true });
    if (!gl) return;
    const shaders = [];
    const compile = (type, source) => {
      const shader = gl.createShader(type);
      shaders.push(shader);
      gl.shaderSource(shader, source); gl.compileShader(shader);
      return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
    };
    const vertex = compile(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}');
    const fragment = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    if (!vertex || !fragment) { shaders.forEach(s => gl.deleteShader(s)); return; }
    const program = gl.createProgram();
    gl.attachShader(program, vertex); gl.attachShader(program, fragment); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { gl.deleteProgram(program); shaders.forEach(s => gl.deleteShader(s)); return; }
    gl.useProgram(program);
    const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    const attr = gl.getAttribLocation(program, 'p'); gl.enableVertexAttribArray(attr); gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
    const uniforms = Object.fromEntries(['u_res','u_time','u_arcs','u_flash'].map(k => [k, gl.getUniformLocation(program,k)]));
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame, last = performance.now(), crawl = 0, arcs = 2.4;
    const draw = now => {
      const dt = Math.min(.05,(now-last)/1000); last = now;
      const dpr = Math.min(devicePixelRatio || 1,2);
      const w = Math.max(1,Math.round(node.clientWidth*dpr)), h = Math.max(1,Math.round(node.clientHeight*dpr));
      if (node.width !== w || node.height !== h) { node.width=w; node.height=h; gl.viewport(0,0,w,h); }
      arcs += (energy.current.target-arcs)*Math.min(1,dt*5);
      energy.current.flash *= Math.exp(-3.6*dt); crawl += dt*(.6+arcs/6*1.1);
      gl.uniform2f(uniforms.u_res,w,h); gl.uniform1f(uniforms.u_time,reduced.matches?3:crawl);
      gl.uniform1f(uniforms.u_arcs,reduced.matches?2.4:arcs); gl.uniform1f(uniforms.u_flash,reduced.matches?0:energy.current.flash);
      gl.drawArrays(gl.TRIANGLES,0,3); node.style.opacity='1';
      if (!reduced.matches && !document.hidden) frame=requestAnimationFrame(draw);
    };
    const restart = () => { cancelAnimationFrame(frame); last=performance.now(); frame=requestAnimationFrame(draw); };
    const observer=new ResizeObserver(restart); observer.observe(node);
    reduced.addEventListener('change',restart); document.addEventListener('visibilitychange',restart); restart();
    return () => { cancelAnimationFrame(frame); observer.disconnect(); reduced.removeEventListener('change',restart); document.removeEventListener('visibilitychange',restart); gl.deleteBuffer(buffer); gl.deleteProgram(program); shaders.forEach(s=>gl.deleteShader(s)); };
  }, []);
  return <button type="button" className="induction-button" onClick={event => { energy.current.flash=1; onClick?.(event); }}
    onPointerEnter={() => { energy.current.target=5.8; }} onPointerLeave={() => { energy.current.target=2.4; }}
    onFocus={() => { energy.current.target=5.8; }} onBlur={() => { energy.current.target=2.4; }}>
    <canvas ref={canvas} aria-hidden="true" />
    <span>{children}</span>
  </button>;
}
