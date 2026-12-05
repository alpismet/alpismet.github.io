import{g as P,m as a,u as oa}from"./main-B9fyxY_B.js";import{atlasFor as J,mountLabels as z,glyph as ra}from"./atlas-vaka-SQsRZqBl.js";import"./index-CSMJB-rO.js";import"./RoundedBoxGeometry-DRH7-6RU.js";import"./three.module-D3WW0JWo.js";import"./hangar-CO0tT7D1.js";const I=t=>oa(t),N=48,Q=600,aa=470,na=.8660254,d=(t,i,o=0)=>[Q+(t-i)*na*N,aa+(t+i)*.5*N-o*N],ta=t=>t.map(i=>i.toFixed(1)).join(","),R=(t,i)=>`<polygon class="${i}" points="${t.map(ta).join(" ")}"/>`;function k(t,i,o,l,r,e,p="bx"){const u=[d(t,i,o+e),d(t+l,i,o+e),d(t+l,i+r,o+e),d(t,i+r,o+e)],h=[d(t,i+r,o),d(t+l,i+r,o),d(t+l,i+r,o+e),d(t,i+r,o+e)],v=[d(t+l,i,o),d(t+l,i+r,o),d(t+l,i+r,o+e),d(t+l,i,o+e)];return`<g class="${p}">${R(h,"f-l")}${R(v,"f-r")}${R(u,"f-t")}</g>`}const F=t=>"M"+t.map(i=>ta(d(...i))).join(" L"),S=(t,i,o)=>`<g class="bt-net" data-at="${o}"><path class="bt-net__base" d="${F(i)}" pathLength="1"/><path class="bt-net__pulse" d="${F(i)}" pathLength="1" data-pulse="${t}"/></g>`,E=(t,i,o,l,r="",e="middle",p=0,u=0)=>{const[h,v]=d(t,i,o);return`<text class="bt-lbl ${r}" x="${(h+u).toFixed(1)}" y="${(v+p).toFixed(1)}" text-anchor="${e}">${l}</text>`},la=[a("vaka-bites.scenario-and-control"),a("vaka-bites.instructor-console"),a("vaka-bites.audio-and-visual-guidance"),a("vaka-bites.data-recording"),a("vaka-bites.reporting-and-evaluation"),a("vaka-bites.hardware-integration"),a("vaka-bites.multi-user-support")];function ca(){const i=[[-4.2,4.2],[0,0],[4.2,-4.2]],o=["MİLGEM 6-12 SGTES",a("vaka-bites.radio-operation-training-vr"),a("vaka-bites.engine-introduction-and-maintenance")],p=["M-64 6 L56 6 L68 -4 L-58 -4 Z M-36 -4 L-30 -16 L6 -16 L10 -4 M-12 -16 L-10 -34 L-4 -34 L-2 -16 M-48 -4 L-46 -9 L-38 -9 L-38 -4 M24 -4 L26 -10 L40 -10","M-34 4 L34 4 L34 -24 L-34 -24 Z M-34 -24 l0 -6 h68 l0 6 M-28 -30 v-4 M-18 -30 v-4 M-8 -30 v-4 M2 -30 v-4 M12 -30 v-4 M22 -30 v-4 M-28 -18 h20 v8 h-20 Z M6 -14 a4 4 0 1 0 .1 0 M20 -14 a4 4 0 1 0 .1 0 M44 4 q8 -10 6 -24 q-2 -8 4 -10","M-40 4 L40 4 L40 -22 L-40 -22 Z M-34 -22 L-34 -34 L34 -34 L34 -22 M-26 -34 v-6 M-10 -34 v-6 M6 -34 v-6 M22 -34 v-6 M-52 -16 a10 10 0 1 0 0.1 0 M40 -14 h12 v10 h-12"],u=i.map(([c,m],b)=>{const[A,q]=d(c+1.3,m+1.3,6.4799999999999995),[_,B]=d(c,m,6.3+.18);return`<g class="bt-proj" data-at="${(.64+b*.09).toFixed(2)}">
      ${k(c,m,6.3,2.6,2.6,.18,"bx bx--plate")}
      <path class="bt-ill" d="${p[b]}" transform="translate(${A.toFixed(1)} ${(q-4).toFixed(1)}) scale(.85)"/>
      <text class="bt-lbl bt-lbl--p" x="${_.toFixed(1)}" y="${(B-16).toFixed(1)}" text-anchor="middle">${o[b]}</text>
    </g>`}).join(""),h=i.map(([c,m],b)=>S("b"+b,[[c+1.3,m+1.3,1.5],[c+1.3,m+1.3,6.3]],(.64+b*.09).toFixed(2))).join(""),v=`<g class="bt-dev" data-at=".36">${k(-1.8,7.4,0,2.8,1.3,.72,"bx bx--dev")}${k(-1.6,7.55,.72,1.1,.08,.7,"bx bx--scr")}${k(-.35,7.55,.72,1.1,.08,.7,"bx bx--scr")}${E(-.4,8.7,0,a("vaka-bites.instructor-console-pc"),"bt-lbl--d","middle",44)}</g>`,D=[0,1,2].map(c=>{const m=4.6+c*1.6,b=4.2;return`<g class="bt-dev" data-at="${(.42+c*.03).toFixed(2)}">${k(m,b,0,.6,.6,.55,"bx bx--dev")}${k(m-.1,b+.05,.62,.8,.5,.32,"bx bx--hs")}</g>`}).join("")+`<g class="bt-dev" data-at=".48">${E(6.4,4.8,0,a("vaka-bites.vr-headsets"),"bt-lbl--d","middle",30)}</g>`,G=`<g class="bt-dev" data-at=".5">${k(5.8,-5.1,0,.3,.3,1,"bx bx--dev")}${k(4.6,-5,1,2.7,.12,1.55,"bx bx--tv")}${E(5.95,-4.88,0,a("vaka-bites.spectator-screen"),"bt-lbl--d","middle",30)}</g>`,T=[S("n0",[[-.4,2,.02],[-.4,7.4,.02]],".36"),S("n1",[[2,1,.02],[4.9,1,.02],[4.9,4.2,.02]],".42"),S("n2",[[2,1.4,.02],[6.5,1.4,.02],[6.5,4.2,.02]],".45"),S("n3",[[2,1.8,.02],[8.1,1.8,.02],[8.1,4.2,.02]],".48"),S("n4",[[1,-2,.02],[1,-4.6,.02],[5.95,-4.6,.02]],".5")].join("");let g="";for(let c=-7;c<=7;c++)g+=`<path d="${F([[c,-7,0],[c,7,0]])}"/><path d="${F([[-7,c,0],[7,c,0]])}"/>`;return`<svg class="bt-dia" viewBox="60 40 1100 840" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs><radialGradient id="btg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="var(--accent)" stop-opacity=".22"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></radialGradient></defs>
    <g class="bt-grid">${g}</g>
    <ellipse cx="${Q}" cy="${aa+10}" rx="300" ry="140" fill="url(#btg)" class="bt-halo"/>
    ${T}
    <g class="bt-core">${k(-2,-2,0,4,4,.5,"bx bx--core")}${k(-1.5,-1.5,.5,3,3,.95,"bx bx--core2")}${k(-1,-1,1.45,2,2,.06,"bx bx--glow")}</g>
    ${E(-2,2,.6,a("vaka-bites.training-product"),"bt-lbl--core","end",0,-18)}${E(-2,2,.6,a("vaka-bites.the-common-base"),"bt-lbl--s","end",20,-18)}
    ${v}${D}${G}${h}${u}
  </svg>`}const da=()=>`<ol class="bt-mods" aria-label="${a("vaka-bites.product-modules")}">${la.map((t,i)=>`<li data-at="${(.03+i*.04).toFixed(2)}"><span class="num">${String(i+1).padStart(2,"0")}</span>${t}</li>`).join("")}</ol>`,pa=[{n:"MİLGEM 6-12 SGTES",c:"ASELSAN",t:a("vaka-bites.multi-user-vr-maintenance-training-for-the"),href:"work/milgem/",img:"media/milgem/next.jpg"},{n:a("vaka-bites.radio-operation-training-vr"),c:"ASELSAN",t:a("vaka-bites.one-of-the-customer-projects-i"),href:"#bt-radio",img:"media/bites/radio-card.jpg"},{n:a("vaka-bites.engine-introduction-and-maintenance"),c:a("vaka-bites.naval-petty-officer-vocational-school-with"),t:a("vaka-bites.a-diesel-engine-vr-application-and"),href:"work/dimosag/",img:"media/dimosag/next.jpg"}],ba=[["inf1",a("vaka-bites.infantry"),"inf"],["arm1",a("vaka-bites.tank"),"arm"],["ugv",a("vaka-bites.unmanned-ground-vehicle"),"ugv"],["uav",a("vaka-bites.uav"),"uav"]],$a={line:a("vaka-bites.the-bites-simulation-and-training-product"),meta:[[a("vaka-bites.employer"),a("vaka-bites.bites-defence-aerospace-an-aselsan-company")],[a("vaka-bites.dates"),a("vaka-bites.march-2023-december-2025")],[a("vaka-bites.role"),a("vaka-bites.senior-game-developer-product-engineer")],[a("vaka-bites.team"),a("vaka-bites.assistant-team-lead-nine-person-team")]],hero:{webgl:!0},nextImg:"media/bites/next.jpg",brief:{lead:a("vaka-bites.at-bites-i-built-the-companys"),cols:[[a("vaka-bites.the-product"),a("vaka-bites.the-common-base-the-companys-training")],[a("vaka-bites.my-part"),a("vaka-bites.i-designed-the-architecture-built-editor")]]},build(t,i,o){const l=pa.map((e,p)=>`
      <a class="bt-card" href="${e.href}" ${e.href.startsWith("#")?"data-bt-jump":""} data-cursor="${e.href.startsWith("#")?a("vaka-bites.see-it"):a("vaka-bites.open-case")}">
        <div class="c-media bt-card__m reveal-clip"><img src="${I(e.img)}" alt="" loading="lazy" decoding="async"></div>
        <p class="bt-card__c num"><b>0${p+1}</b>${e.c}</p>
        <h3>${e.n}</h3><p>${e.t}</p>
        <span class="bt-card__go">${e.href.startsWith("#")?a("vaka-bites.short-entry-below"):a("vaka-bites.open-the-case")}<i aria-hidden="true">${e.href.startsWith("#")?"↓":"→"}</i></span>
      </a>`).join(""),r=ba.map(([e,p,u])=>`<button type="button" class="bt-u" data-unit="${e}"><span class="atl-ico">${ra(u)}</span>${p}</button>`).join("");return`
      ${o.hero(t,i).replace("</dl>",`</dl><p class="bt-hero__tag">${a("vaka-bites.re-creation-a-mixed-reality-tactical-map")}</p>`)}
      ${o.brief(i,"01")}
      <section class="c-pin bt-pin" data-chapter="${a("vaka-bites.the-product")}" data-bt-pin style="height:400vh">
        <div class="c-pin__sticky">
          <div class="bt-dia__wrap">${ca()}</div>
          ${da()}
          <div class="c-pin__copy bt-copy">
            <p class="c-label"><b>02</b>${a("vaka-bites.the-product")}</p>
            <div class="bt-steps">
              <div class="c-pin__step is-on" data-bstep><h3>${a("vaka-bites.one-common-base")}</h3><p>${a("vaka-bites.scenario-and-control-the-instructor-console")}</p></div>
              <div class="c-pin__step" data-bstep><h3>${a("vaka-bites.one-system-many-seats")}</h3><p>${a("vaka-bites.real-time-and-multi-user-on-a-closed")}</p></div>
              <div class="c-pin__step" data-bstep><h3>${a("vaka-bites.customer-projects-on-top")}</h3><p>${a("vaka-bites.a-new-customer-project-starts-from")}</p></div>
            </div>
          </div>
          <p class="bt-tag">${a("vaka-bites.diagram-not-to-scale")}</p>
        </div>
      </section>
      <section class="c-sec bt-projects grid12" data-chapter="${a("vaka-bites.projects")}">
        <div class="cx-head grid12"><p class="c-label"><b>03</b>${a("vaka-bites.projects")}</p><h2>${a("vaka-bites.customer-projects-built-on-the-product")}</h2></div>
        <div class="bt-cards">${l}</div>
      </section>
      <section class="c-sec bt-radio grid12" id="bt-radio" data-chapter="${a("vaka-bites.radio")}">
        <div class="bt-radio__text">
          <p class="c-label"><b>04</b>${a("vaka-bites.radio-operation-training-vr")}</p>
          <h2>${a("vaka-bites.radio-operation-training-vr")}</h2>
          <dl class="bt-radio__meta"><div><dt>${a("vaka-bites.client")}</dt><dd>ASELSAN</dd></div><div><dt>${a("vaka-bites.employer")}</dt><dd>${a("vaka-bites.bites")}</dd></div></dl>
          <p>${a("vaka-bites.one-of-the-customer-projects-i")}</p>
        </div>
        <div class="bt-radio__media">
          <div class="c-media c-media--r169 reveal-clip" data-video="media/bites/radio-loop.mp4" data-poster="media/bites/radio-loop.jpg"></div>
          <div class="bt-panel" aria-hidden="true">
            <header><span>${a("vaka-bites.radio-set")}</span><span class="num">${a("vaka-bites.step-3-of-6")}</span></header>
            <h4>${a("vaka-bites.select-a-channel")}</h4>
            <ol><li class="done">${a("vaka-bites.check-the-cables")}</li><li class="done">${a("vaka-bites.power-on")}</li><li class="now">${a("vaka-bites.select-a-channel")}</li><li>${a("vaka-bites.press-to-talk")}</li><li>${a("vaka-bites.release-and-listen")}</li><li>${a("vaka-bites.power-off")}</li></ol>
            <footer><span>${a("vaka-bites.sample-steps")}</span><span>${a("vaka-bites.trainee-1")}</span></footer>
          </div>
          <p class="c-cap"><b>${a("vaka-bites.re-creation")}</b><span>${a("vaka-bites.a-generic-olive-radio-set-with")}</span></p>
        </div>
      </section>
      <section class="c-pin atl-pin" data-chapter="${a("vaka-bites.tactical-map")}" data-gl="scrub" style="height:460vh">
        <div class="c-pin__sticky">
          <div class="c-pin__labels atl-labels" data-labels></div>
          <p class="bt-maptag">${a("vaka-bites.re-creation-a-mixed-reality-tactical-map")}</p>
          <div class="c-pin__copy">
            <p class="c-label"><b>05</b>${a("vaka-bites.tactical-map")}</p>
            <div class="atl-steps">
              <div class="c-pin__step is-on" data-step="0"><h3>${a("vaka-bites.a-map-on-the-table")}</h3><p>${a("vaka-bites.a-holographic-terrain-on-a-real")}</p></div>
              <div class="c-pin__step" data-step="1"><h3>${a("vaka-bites.units-on-the-ground")}</h3><p>${a("vaka-bites.infantry-tanks-and-unmanned-ground-vehicles")}</p></div>
              <div class="c-pin__step" data-step="2"><h3>${a("vaka-bites.a-uav-sweeps-the-map")}</h3><p>${a("vaka-bites.it-flies-lanes-over-the-terrain")}</p></div>
              <div class="c-pin__step" data-step="3"><h3>${a("vaka-bites.links-between-units")}</h3><p>${a("vaka-bites.arcs-with-pulses-running-along-them")}</p></div>
            </div>
          </div>
          <div class="atl-dial" aria-hidden="true"><i data-dial></i><span></span><span></span><span></span><span></span></div>
        </div>
      </section>
      <section class="c-sec bt-play" data-chapter="${a("vaka-bites.try-it")}" data-gl="play">
        <div class="bt-play__labels atl-labels" data-play-labels></div>
        <div class="bt-play__panel">
          <p class="c-label"><b>06</b>${a("vaka-bites.try-it")}</p>
          <h2>${a("vaka-bites.pick-a-unit")}</h2>
          <p class="bt-play__hint">${a("vaka-bites.the-camera-follows-it-switch-layers")}</p>
          <div class="bt-play__units">${r}<button type="button" class="bt-u is-on" data-unit=""><span class="atl-ico"><svg viewBox="0 0 14 14" aria-hidden="true"><rect x="1.5" y="3" width="11" height="8" rx="1"/></svg></span>${a("vaka-bites.whole-map")}</button></div>
          <div class="bt-play__layers">${[["routes",a("vaka-bites.routes")],["links",a("vaka-bites.links")],["scan",a("vaka-bites.uav-sweep")]].map(([e,p])=>`<button type="button" class="bt-l is-on" data-layer="${e}" aria-pressed="true"><i></i>${p}</button>`).join("")}</div>
          <label class="bt-play__time"><span>${a("vaka-bites.time")}</span><input type="range" min="0" max="1000" value="300" data-time aria-label="${a("vaka-bites.time-on-the-map")}"></label>
        </div>
        <p class="bt-maptag bt-maptag--play">${a("vaka-bites.re-creation-live-rendered-at-your-screens")}</p>
      </section>
      <section class="c-sec c-grid grid12" data-chapter="${a("vaka-bites.details")}">
        <figure class="a"><div class="c-media c-media--r169 reveal-clip"><img src="${I("media/bites/units.webp")}" alt="${a("vaka-bites.re-creation-a-tank-and-infantry-markers")}" loading="lazy" decoding="async"></div><p class="c-cap"><b>${a("vaka-bites.close-up")}</b><span>${a("vaka-bites.re-creation-units-fitted-to-the-slope")}</span></p></figure>
        <figure class="b"><div class="c-media c-media--r45 reveal-clip"><img src="${I("media/bites/detail.webp")}" alt="${a("vaka-bites.re-creation-a-command-post-marker-with")}" loading="lazy" decoding="async"></div><p class="c-cap"><b>${a("vaka-bites.links")}</b><span>${a("vaka-bites.re-creation-link-arcs-leaving-one-point")}</span></p></figure>
        <figure class="c"><div class="c-media c-media--r169 reveal-clip" data-video="media/bites/plan-loop.mp4" data-poster="media/bites/plan-loop.jpg"></div><p class="c-cap"><b>${a("vaka-bites.from-above")}</b><span>${a("vaka-bites.re-creation-the-map-in-plan-view")}</span></p></figure>
      </section>
      ${o.numbers(i,"07")}
      ${o.credits(i)}
      ${o.next(t)}`},numbers:{label:a("vaka-bites.facts"),h:a("vaka-bites.one-product-many-customer-projects"),items:[[a("vaka-bites.people-in-the-development-team-where"),"9",""],[a("vaka-bites.customer-projects-named-on-this-page"),"3",""],[a("vaka-bites.years-at-bites-march-2023-december"),"2",a("vaka-bites.years-10-months")]]},credits:[[a("vaka-bites.employer"),a("vaka-bites.bites-defence-aerospace-an-aselsan-company")],[a("vaka-bites.role"),a("vaka-bites.senior-game-developer-product-engineer-assistant")],[a("vaka-bites.dates"),a("vaka-bites.march-2023-december-2025")],[a("vaka-bites.product"),a("vaka-bites.mixed-reality-simulation-and-training-product")],[a("vaka-bites.customer-projects-named-here"),a("vaka-bites.milgem-6-12-sgtes-radio-operation-training")],[a("vaka-bites.setup"),a("vaka-bites.pc-instructor-console-several-vr-headsets")],[a("vaka-bites.also"),a("vaka-bites.editor-tooling-custom-shaders-scenario-design")],[a("vaka-bites.stack"),a("vaka-bites.unity-c-mirror-openxr")]],enter(t,i,o,l){const r=J(i);r.intro=0,P.to(r,{intro:1,duration:l.shared?2.8:2.4,delay:l.shared?.2:0,ease:"power3.out"})},init(t,i,o,l){const{stage:r}=i,e=J(i);r.setController(e),e.fixed=!1,e.clock=0,e.heroK=0,e.frame.x=.15,e.frame.y=-.035,e.heroDist=1.16,e.free(48),e.snap(),["routes","links","scan"].forEach(s=>e.setLayer(s,!0)),l.atl=e;const p=[...t.querySelectorAll("[data-gl]")],u=new Set;p.forEach(s=>o({trigger:s,start:"top bottom",end:"bottom top",onToggle:n=>{n.isActive?u.add(s):u.delete(s),r.show(u.size>0)}})),r.show(!0),o({trigger:p[0],start:"top top",end:"bottom top",scrub:!0,onUpdate:s=>{e.heroK=s.progress}});const h=innerWidth<760,v=t.querySelector("[data-bt-pin]"),D=[...v.querySelectorAll("[data-bstep]")],G=[...v.querySelectorAll("[data-at]")].map(s=>[s,+s.dataset.at,!1]),T=[...v.querySelectorAll("[data-pulse]")];let g=0,c=!1,m=-1;const b=()=>{const s=g<.33?0:g<.62?1:2;s!==m&&(m=s,D.forEach((n,$)=>n.classList.toggle("is-on",$===s)));for(const n of G){const $=g>=n[1];$!==n[2]&&(n[2]=$,n[0].classList.toggle("on",$))}v.style.setProperty("--bp",g.toFixed(4))};o({trigger:v,start:"top bottom",end:"bottom top",onToggle:s=>{c=s.isActive}}),o({trigger:v,start:"top top",end:"bottom bottom",scrub:!0,onUpdate:s=>{g=s.progress,b()},onRefresh:s=>{g=s.progress,b()}}),b();let A=0;const q=(s,n)=>{if(!c)return;A+=(n||16)/1e3;const $=(-(A*.35)%1).toFixed(4);for(const ia of T)ia.style.strokeDashoffset=$};P.ticker.add(q),l.tickers.push(q),t.querySelectorAll("[data-bt-jump]").forEach(s=>s.addEventListener("click",n=>{n.preventDefault(),i.lenis?i.lenis.scrollTo(t.querySelector("#bt-radio"),{duration:1.4}):t.querySelector("#bt-radio").scrollIntoView({behavior:"smooth"})}));const _=t.querySelector('[data-gl="scrub"]'),B=[..._.querySelectorAll("[data-step]")],ea=_.querySelector("[data-dial]"),C=z(_.querySelector("[data-labels]"),e,{compact:h,right:h?10:96,top:h?96:64});l.atlLabels=C;let f=0,M=!1,Z=!1,K=-1,L=!1;const O=()=>{if(!M)return;e.setProgress(f);const s=f<.2?0:f<.45?1:f<.79?2:3;K!==s&&(K=s,B.forEach((n,$)=>n.classList.toggle("is-on",$===s))),ea.style.transform=`scaleX(${f})`};o({trigger:_,start:"top bottom",end:"bottom top",onToggle:s=>{M=s.isActive,M?(O(),e.snap()):(C.hide(),L||(e.free(48),e.snap()))}}),o({trigger:_,start:"top top",end:"bottom bottom",scrub:!0,onToggle:s=>{Z=s.isActive},onUpdate:s=>{f=s.progress,O()}});const j=t.querySelector('[data-gl="play"]'),V=[...j.querySelectorAll("[data-unit]")],sa=[...j.querySelectorAll("[data-layer]")],U=j.querySelector("[data-time]"),W=z(j.querySelector("[data-play-labels]"),e,{compact:!0,right:h?10:96,top:h?70:64});l.playLabels=W;let w=null,y=.3,Y=!0,x=null;const X=s=>{if(s&&!x){x={dpr:r.dpr,max:r.maxDpr};const n=Math.min(2,window.devicePixelRatio||1);n>r.dpr&&(r.maxDpr=n,r.dpr=n,r.resize())}else!s&&x&&(r.maxDpr=x.max,r.dpr>x.max&&(r.dpr=x.dpr,r.resize()),x=null)};l.restoreDpr=()=>X(!1),o({trigger:j,start:"top 55%",end:"bottom 45%",onToggle:s=>{L=s.isActive,X(L),L?e.setPlay(y,w):(W.hide(),M||e.free(48))}}),V.forEach(s=>s.addEventListener("click",()=>{w=s.dataset.unit||null,V.forEach(n=>n.classList.toggle("is-on",n===s)),L&&e.setPlay(y,w)})),sa.forEach(s=>s.addEventListener("click",()=>{const n=!s.classList.contains("is-on");s.classList.toggle("is-on",n),s.setAttribute("aria-pressed",String(n)),e.setLayer(s.dataset.layer,n)})),U.addEventListener("input",()=>{Y=!1,y=+U.value/1e3,L&&e.setPlay(y,w)});const H=(s,n)=>{M&&C.tick(Z&&f>.015&&f<.992),L&&(Y&&(y=(y+(n||16)/1e3/60)%1,U.value=String(Math.round(y*1e3)),e.setPlay(y,w)),W.tick(!0))};P.ticker.add(H),l.tickers.push(H)},destroy(t){t.atlLabels?.destroy(),t.playLabels?.destroy(),t.restoreDpr?.(),t.atl&&(P.killTweensOf(t.atl),t.atl.intro=1,t.atl.heroK=0,["routes","links","scan"].forEach(i=>t.atl.setLayer(i,!0)),t.atl.free(48))}};export{$a as default};
