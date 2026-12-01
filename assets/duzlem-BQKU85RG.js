import{W as N,a as _,b as G,d as U,T as Z,e as $,V as y,f as j,M as q,g as X,h as Y,L as V}from"./three.module-D3WW0JWo.js";import{g as w}from"./main-Ce8oV9i4.js";import"./index-Q5qIb-sJ.js";const T=8,z=1.5,J=`
uniform vec2 uRes; uniform float uVel; uniform float uExpand; uniform float uTime; uniform float uBend;
varying vec2 vUv; varying float vLift;
void main() {
  vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  float sx = sin(uv.x * 3.14159265), sy = sin(uv.y * 3.14159265);
  // paper-like lag under fast scroll
  w.y -= sx * uVel * uRes.y * 0.16 * uBend;
  w.z -= sx * sy * abs(uVel) * 90.0 * uBend;
  // expand: balloon toward the viewer, with a travelling ripple
  float lift = sx * sy * uExpand * 280.0 + sin(uv.y * 9.0 - uTime * 7.0) * uExpand * 34.0 * sx;
  w.z += lift; vLift = lift;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,K=`
precision highp float;
uniform sampler2D uTex; uniform vec2 uTexRes; uniform vec2 uRes;
uniform float uHover; uniform vec2 uMouse; uniform vec3 uDrops[${T}]; uniform float uTime;
uniform float uVel; uniform float uZoom; uniform float uShift; uniform vec2 uInset; uniform float uAlpha;
uniform float uShade; uniform float uDim; uniform float uExpand; uniform float uLoaded;
varying vec2 vUv; varying float vLift;
vec2 cover(vec2 uv) {
  float ar = uRes.x / uRes.y, tr = uTexRes.x / uTexRes.y;
  vec2 s = ar > tr ? vec2(1.0, tr / ar) : vec2(ar / tr, 1.0);
  return (uv - 0.5) * s + 0.5;
}
void main() {
  vec2 uv = vUv;
  vec2 asp = vec2(uRes.x / uRes.y, 1.0);
  // rings left behind by the cursor
  vec2 disp = vec2(0.0); float shine = 0.0;
  for (int i = 0; i < ${T}; i++) {
    vec3 d = uDrops[i]; float age = uTime - d.z;
    if (age < 0.0 || age > ${z.toFixed(1)}) continue;
    vec2 to = (uv - d.xy) * asp; float dist = length(to);
    float k = age / ${z.toFixed(1)}; float band = dist - (0.04 + age * 0.34);
    float wv = sin(band * 46.0) * exp(-band * band * 260.0) * (1.0 - k) * (1.0 - k);
    disp += normalize(to + 1e-5) / asp * wv * 0.022; shine += wv;
  }
  vec2 toM = (uv - uMouse) * asp;
  float lens = smoothstep(0.4, 0.0, length(toM)) * uHover;
  disp -= normalize(toM + 1e-5) / asp * lens * 0.02;
  vec2 tuv = cover(uv);
  tuv = (tuv - 0.5) / (uZoom + 0.04 * uHover) + 0.5;
  tuv.y += uShift;
  tuv += disp;
  float sp = uVel * 0.006 + lens * 0.0022 + abs(shine) * 0.002 + uExpand * 0.0035;
  vec3 c = vec3(texture2D(uTex, tuv + vec2(0.0, sp)).r, texture2D(uTex, tuv).g, texture2D(uTex, tuv - vec2(0.0, sp)).b);
  c = mix(vec3(0.055, 0.071, 0.086), c, uLoaded);
  c += vec3(1.0, 0.82, 0.62) * max(shine, 0.0) * 0.1;
  // the crest of the balloon catches the lamp
  c += vec3(1.0, 0.64, 0.27) * smoothstep(120.0, 290.0, vLift) * 0.07;
  // resting grade of an unhovered card
  c *= mix(1.0, 0.86, uDim);
  // the case hero's own scrim, faded in while the plane grows so the hand-over is exact
  float top = 0.55 * (1.0 - smoothstep(0.0, 0.26, 1.0 - uv.y));
  float bot = 0.82 * smoothstep(0.52, 1.0, 1.0 - uv.y);
  c = mix(c, vec3(0.027, 0.035, 0.047), clamp(top + bot, 0.0, 1.0) * uShade);
  float m = step(uInset.x, uv.x) * step(uv.x, 1.0 - uInset.x) * step(uInset.y, uv.y) * step(uv.y, 1.0 - uInset.y);
  gl_FragColor = vec4(c, m * uAlpha);
}`;function ae({lenis:A}){if(!matchMedia("(pointer: fine)").matches||matchMedia("(prefers-reduced-motion: reduce)").matches)return null;let h;try{h=new N({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return null}h.setClearColor(0,0);const c=h.domElement;c.className="planes",c.setAttribute("aria-hidden","true"),document.body.appendChild(c);const g=document.createElement("div");g.className="planes__hold",g.setAttribute("aria-hidden","true"),document.body.appendChild(g);const b=new _,m=new G(30,1,10,2e4),F=new U(1,1,40,40),P=new Z,f=[];let x=0,d=0,E=0,M=0,L=!1,S=!1,I=0;c.addEventListener("webglcontextlost",t=>{t.preventDefault(),S=!0,f.forEach(a=>a.box?.classList.remove("is-gl"))});const D=()=>{x=innerWidth,d=innerHeight,h.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),h.setSize(x,d,!1),m.aspect=x/d,m.position.set(0,0,d/2/Math.tan(m.fov*Math.PI/360)),m.far=m.position.z*4,m.updateProjectionMatrix()};D(),window.addEventListener("resize",D);const R=t=>(t.minFilter=V,t.magFilter=V,t.generateMipmaps=!1,t);function C({box:t=null,media:a,poster:s=null,zoom:e=1,dim:i=0}){const o=new $({vertexShader:J,fragmentShader:K,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:null},uTexRes:{value:new y(16,10)},uRes:{value:new y(1,1)},uHover:{value:0},uMouse:{value:new y(.5,.5)},uDrops:{value:Array.from({length:T},()=>new j(0,0,-99))},uTime:{value:0},uVel:{value:0},uZoom:{value:e},uShift:{value:0},uInset:{value:new y(0,0)},uAlpha:{value:1},uShade:{value:0},uDim:{value:i},uExpand:{value:0},uBend:{value:1},uLoaded:{value:0}}}),u=new q(F,o);u.frustumCulled=!1,u.visible=!1,b.add(u);const n={box:t,media:a,mesh:u,u:o.uniforms,zoom:e,dim:i,hover:0,hoverT:0,n:0,lx:-1,ly:-1,override:null,ready:!1,alpha:1},l=r=>{const v=R(new Y(r));v.needsUpdate=!0,n.imgTex=v,n.vidOn||(n.u.uTex.value=v,n.u.uTexRes.value.set(r.naturalWidth||16,r.naturalHeight||10),n.ready=!0)};return a.tagName==="IMG"?a.complete&&a.naturalWidth?l(a):a.addEventListener("load",()=>l(a),{once:!0}):(s&&P.load(s,r=>{R(r),n.imgTex=r,n.vidOn||(n.u.uTex.value=r,n.u.uTexRes.value.set(r.image.naturalWidth||16,r.image.naturalHeight||10),n.ready=!0)}),n.vidTex=R(new X(a))),f.push(n),n}function H(t,a,s={}){const e=C({box:t,media:a,...s}),i=()=>{e.hoverT=1},o=()=>{e.hoverT=0},u=n=>{const l=t.getBoundingClientRect(),r=(n.clientX-l.left)/l.width,v=1-(n.clientY-l.top)/l.height;e.u.uMouse.value.set(r,v),Math.hypot((r-e.lx)*(l.width/l.height),v-e.ly)>.07&&(e.u.uDrops.value[e.n++%T].set(r,v,M),e.lx=r,e.ly=v)};return t.addEventListener("pointerenter",i),t.addEventListener("pointerleave",o),t.addEventListener("pointermove",u),e.unbind=()=>{t.removeEventListener("pointerenter",i),t.removeEventListener("pointerleave",o),t.removeEventListener("pointermove",u)},e}function O(t,a=!1){if(!t||t.gone||t===p&&!a)return;t.gone=!0,b.remove(t.mesh),t.mesh.material.dispose(),t.unbind?.(),t.vidTex?.dispose(),t.imgTex&&t.media.tagName==="IMG"&&t.imgTex.dispose(),t.box?.classList.remove("is-gl");const s=f.indexOf(t);s>=0&&f.splice(s,1),L=!0}function W(t){if(S)return;const a=Math.min(.05,(t||16)/1e3);M+=a,E+=(Math.max(-1,Math.min(1,(A.velocity||0)/60))-E)*.12;let s=!1;for(const e of f){e.vidTex&&!e.vidOn&&e.media.readyState>=2&&(e.media.currentTime>0||!e.media.paused)&&(e.vidOn=!0,e.u.uTex.value=e.vidTex,e.u.uTexRes.value.set(e.media.videoWidth||16,e.media.videoHeight||9),e.ready=!0);let i=e.override;if(!i){if(!e.box||!e.box.isConnected){e.mesh.visible=!1;continue}const u=e.box.getBoundingClientRect();i={x:u.left,y:u.top,w:u.width,h:u.height}}if(!e.override&&e.box)if(I&&i.w>1){const u=e.box.closest("a")||e.box;e.u.uAlpha.value=e.alpha*parseFloat(getComputedStyle(u).opacity)*parseFloat(getComputedStyle(u.parentElement).opacity)}else e.u.uAlpha.value=e.alpha;const o=e.ready&&i.w>1&&i.h>1&&i.y<d*1.2&&i.y+i.h>-d*.2&&e.u.uAlpha.value>.001;if(e.mesh.visible=o,e.box&&!e.detached&&e.box.classList.toggle("is-gl",e.ready),!!o){if(s=!0,e.u.uLoaded.value+=(1-e.u.uLoaded.value)*Math.min(1,a*6),e.hover+=(e.hoverT-e.hover)*Math.min(1,a*7),e.u.uHover.value=e.override?e.hover*(1-e.u.uExpand.value):e.hover,e.u.uTime.value=M,e.u.uVel.value=e.override?0:E,e.u.uRes.value.set(i.w,i.h),!e.override&&e.box){e.u.uShift.value=e.box._shift||0;const u=e.box._inset||0;e.u.uInset.value.set(u*.06,u*.1),e.u.uDim.value=e.dim*(1-e.hover)}e.mesh.position.set(i.x+i.w/2-x/2,-(i.y+i.h/2-d/2),0),e.mesh.scale.set(i.w,i.h,1)}}(s||L)&&(h.render(b,m),L=s)}w.ticker.add((t,a)=>W(a));let p=null;function k(t){let a=t.plane&&!t.plane.gone?t.plane:null;if(a){const o=a.box.getBoundingClientRect();a.override={x:o.left,y:o.top,w:o.width,h:o.height}}else{const o=t.video||t.img;if(!o)return null;a=C({media:o,poster:t.video&&o.poster||null,zoom:1}),a.loose=!0,a.override={x:t.rect.left,y:t.rect.top,w:t.rect.width,h:t.rect.height},t.hide?.()}a.media.tagName==="VIDEO"&&(g.appendChild(a.media),a.media.muted=!0,a.media.play?.().catch(()=>{})),a.detached=!0,a.box?.classList.add("is-gl"),a.unbind?.(),a.hoverT=0,c.style.zIndex="85",f.forEach(o=>{o!==a&&w.to(o,{alpha:0,duration:.45,ease:"power2.out"})}),p=a;const s=a.override,e=a.u,i=w.timeline();return i.to(s,{x:0,y:0,w:x,h:d,duration:1.15,ease:"expo.inOut"},0).to(e.uExpand,{value:1,duration:.44,ease:"sine.out"},0).to(e.uExpand,{value:0,duration:.7,ease:"sine.inOut"},.46).to(e.uZoom,{value:1,duration:1.1,ease:"expo.inOut"},0).to(e.uShift,{value:0,duration:1.1,ease:"expo.inOut"},0).to(e.uInset.value,{x:0,y:0,duration:.5,ease:"power2.out"},0).to(e.uDim,{value:0,duration:.5},0).to(e.uShade,{value:t.shade===!1?0:1,duration:.7,ease:"power2.inOut"},.55),{promise:i.then(),time:()=>a.media.tagName==="VIDEO"&&a.media.currentTime||0}}function B(){const t=p;return t?(p=t,w.to(t.u.uAlpha,{value:0,duration:.9,delay:.25,ease:"power2.inOut",onComplete:()=>{p=null,t.media.tagName==="VIDEO"&&t.media.pause(),t.media.remove(),O(t,!0),c.style.zIndex=""}}).then()):(c.style.zIndex="",Promise.resolve())}return{_list:f,add:H,remove:O,expand:k,release:B,setFading:t=>{I=t?1:0},get busy(){return!!p}}}export{ae as createPlanes};
