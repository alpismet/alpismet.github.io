const M="attribute vec2 p; varying vec2 vUv; void main(){ vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }",S=`precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uScale;      // cover fit
uniform float uAsp;       // box aspect
uniform vec3 uDrops[10]; // x, y (uv), birth time
uniform float uTime;
uniform vec2 uMouse;
uniform float uHover;
void main() {
  vec2 uv = vUv;
  vec2 disp = vec2(0.0);
  float shine = 0.0;
  for (int i = 0; i < 10; i++) {
    vec3 d = uDrops[i];
    float age = uTime - d.z;
    if (age < 0.0 || age > ${1.5.toFixed(1)}) continue;
    vec2 to = (uv - d.xy) * vec2(uAsp, 1.0);
    float dist = length(to);
    float k = age / ${1.5.toFixed(1)};
    float rad = 0.04 + age * 0.34;
    float band = dist - rad;
    float w = sin(band * 46.0) * exp(-band * band * 260.0) * (1.0 - k) * (1.0 - k);
    disp += normalize(to + 1e-5) / vec2(uAsp, 1.0) * w * 0.022;
    shine += w;
  }
  // lens under the cursor
  vec2 toM = (uv - uMouse) * vec2(uAsp, 1.0);
  float dm = length(toM);
  float lens = smoothstep(0.36, 0.0, dm) * uHover;
  disp -= normalize(toM + 1e-5) / vec2(uAsp, 1.0) * lens * 0.02;
  vec2 c = (uv - 0.5) * uScale * (1.0 - 0.03 * uHover) + 0.5 + disp;
  float sp = 0.0018 * lens + abs(shine) * 0.0022;
  vec2 dir = normalize(toM + 1e-5) / vec2(uAsp, 1.0);
  float r = texture2D(uTex, c + dir * sp).r;
  float g = texture2D(uTex, c).g;
  float b = texture2D(uTex, c - dir * sp).b;
  vec3 col = vec3(r, g, b);
  col += vec3(1.0, 0.82, 0.62) * max(shine, 0.0) * 0.11;
  gl_FragColor = vec4(col, 1.0);
}`;let i=null;function y(){if(i!==null)return i;try{const r=document.createElement("canvas");r.className="rip__gl",r.setAttribute("aria-hidden","true");const e=r.getContext("webgl",{alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1});if(!e)return i=!1,i;const f=(a,t)=>{const o=e.createShader(a);if(e.shaderSource(o,t),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(o));return o},s=e.createProgram();if(e.attachShader(s,f(e.VERTEX_SHADER,M)),e.attachShader(s,f(e.FRAGMENT_SHADER,S)),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(s));e.useProgram(s);const g=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,g),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const m=e.getAttribLocation(s,"p");e.enableVertexAttribArray(m),e.vertexAttribPointer(m,2,e.FLOAT,!1,0,0);const d=e.createTexture();e.bindTexture(e.TEXTURE_2D,d),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0);const v={};for(const a of["uScale","uAsp","uTime","uMouse","uHover","uDrops"])v[a]=e.getUniformLocation(s,a);i={canvas:r,gl:e,U:v,owner:null,raf:0},r.addEventListener("webglcontextlost",a=>{a.preventDefault(),p(),i=!1})}catch{i=!1}return i}function p(){i&&(cancelAnimationFrame(i.raf),i.raf=0,i.owner&&(i.owner.box.classList.remove("is-rippling"),i.owner=null),i.canvas.remove())}function F(r){if(!matchMedia("(pointer: fine)").matches||matchMedia("(prefers-reduced-motion: reduce)").matches)return()=>{};const e={box:r,drops:new Float32Array(10*3).fill(-99),n:0,mx:.5,my:.5,hover:0,target:0,lx:-1,ly:-1,lt:0,t0:performance.now(),drawn:!1},f=()=>(performance.now()-e.t0)/1e3,s=(a,t)=>{const o=e.n++%10*3;e.drops[o]=a,e.drops[o+1]=t,e.drops[o+2]=f(),e.lt=f()},g=()=>{const a=i;if(!a||a.owner!==e)return;a.raf=requestAnimationFrame(g);const t=r.querySelector("video, img");if(!t)return;const o=t.tagName==="VIDEO"?t.readyState>=2&&t.videoWidth>0:t.complete&&t.naturalWidth>0;e.hover+=(e.target-e.hover)*.12;const l=f();if(e.target===0&&e.hover<.01&&l-e.lt>1.5){p();return}if(!o)return;const{gl:n,U:c,canvas:u}=a,w=r.clientWidth,_=r.clientHeight,R=Math.min(window.devicePixelRatio||1,1.5),A=Math.max(2,Math.round(w*R)),T=Math.max(2,Math.round(_*R));(u.width!==A||u.height!==T)&&(u.width=A,u.height=T,n.viewport(0,0,A,T)),u._tf!==t.style.transform&&(u.style.transform=t.style.transform,u._tf=t.style.transform);try{n.texImage2D(n.TEXTURE_2D,0,n.RGB,n.RGB,n.UNSIGNED_BYTE,t)}catch{p();return}const L=t.videoWidth||t.naturalWidth,x=t.videoHeight||t.naturalHeight,h=w/_,E=L/x;n.uniform2f(c.uScale,E>h?h/E:1,E>h?1:E/h),n.uniform1f(c.uAsp,h),n.uniform1f(c.uTime,l),n.uniform2f(c.uMouse,e.mx,e.my),n.uniform1f(c.uHover,e.hover),n.uniform3fv(c.uDrops,e.drops),n.drawArrays(n.TRIANGLE_STRIP,0,4),e.drawn||(e.drawn=!0,r.classList.add("is-rippling"))},m=a=>{const t=y();t&&(t.owner&&t.owner!==e&&p(),t.owner!==e&&(t.owner=e,e.drawn=!1,e.hover=0,r.appendChild(t.canvas),cancelAnimationFrame(t.raf),t.raf=requestAnimationFrame(g)),e.target=1,d(a,!0))},d=(a,t)=>{const o=r.getBoundingClientRect(),l=(a.clientX-o.left)/o.width,n=1-(a.clientY-o.top)/o.height;e.mx=l,e.my=n;const c=Math.hypot((l-e.lx)*(o.width/o.height),n-e.ly);(t===!0||c>.07)&&(s(l,n),e.lx=l,e.ly=n)},v=()=>{e.target=0};return r.addEventListener("pointerenter",m),r.addEventListener("pointermove",d),r.addEventListener("pointerleave",v),()=>{r.removeEventListener("pointerenter",m),r.removeEventListener("pointermove",d),r.removeEventListener("pointerleave",v),i&&i.owner===e&&p()}}export{F as a};
