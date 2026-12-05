import{g as $,m as a,b as q,u as C}from"./main-B9fyxY_B.js";import{dieselFor as S}from"./dizel-vaka-NfdPZGxa.js";import"./index-CSMJB-rO.js";import"./RoundedBoxGeometry-DRH7-6RU.js";import"./three.module-D3WW0JWo.js";import"./hangar-CO0tT7D1.js";const A=o=>C(o);function L(o,c){const e=()=>o.querySelectorAll(".c-hero__title[data-fit]").forEach(d=>{d.style.fontSize="";const n=document.createElement("div");n.style.cssText="position:absolute;visibility:hidden;width:var(--g)",document.body.appendChild(n);const g=n.getBoundingClientRect().width||24;n.remove();const v=innerWidth-2*g-8;d.scrollWidth>v&&(d.style.fontSize=parseFloat(getComputedStyle(d).fontSize)*v/d.scrollWidth+"px")}),s=[setTimeout(e,300),setTimeout(e,1200),setTimeout(e,3e3)];document.fonts?.addEventListener?.("loadingdone",e),c._refitOff=()=>{s.forEach(clearTimeout),document.fonts?.removeEventListener?.("loadingdone",e)}}const M=[["air",a("vaka-dimosag.air"),"#79c8ff"],["fuel",a("vaka-dimosag.fuel"),"#ffe27a"],["coolant",a("vaka-dimosag.coolant"),"#62e6b0"],["exhaust",a("vaka-dimosag.exhaust"),"#ff6a48"]],y=[["heroWide","exploded",0,.2],["exploded","explodedB",.2,.38],["explodedB","section",.38,.5],["section","air",.5,.6],["air","fuel",.6,.7],["fuel","coolant",.7,.8],["coolant","exhaust",.8,.9],["exhaust","all",.9,1]],P={line:a("vaka-dimosag.a-diesel-engine-vr-application-and"),meta:[[a("vaka-dimosag.employer"),"BİTES Defence & Aerospace"],[a("vaka-dimosag.client"),a("vaka-dimosag.naval-petty-officer-vocational-school-with")],[a("vaka-dimosag.dates"),a("vaka-dimosag.accepted-october-2024")],[a("vaka-dimosag.role"),a("vaka-dimosag.senior-game-developer-product-engineer")]],hero:{webgl:!0},nextImg:"media/dimosag/next.jpg",brief:{lead:a("vaka-dimosag.a-diesel-engine-vr-application-and-2"),cols:[[a("vaka-dimosag.what-it-is"),a("vaka-dimosag.it-introduces-the-engine-and-its")],[a("vaka-dimosag.my-part"),a("vaka-dimosag.i-built-it-at-bites-on")]]},build(o,c,e){const s=M.map(([d,n,g])=>`<span data-flow="${d}" style="--fc:${g}"><i></i>${n}</span>`).join("");return`
      ${e.hero(o,c)}
      ${e.brief(c,"01")}
      <section class="c-pin dm-engine" data-chapter="${a("vaka-dimosag.the-engine")}" data-gl="exploded" style="height:420vh">
        <div class="c-pin__sticky">
          <div class="c-pin__labels" data-labels></div>
          <div class="c-pin__copy">
            <p class="c-label"><b>02</b>${a("vaka-dimosag.the-engine")}</p>
            <div style="position:relative;height:210px">
              <div class="c-pin__step" data-step="0"><h3>${a("vaka-dimosag.opened-up-part-by-part")}</h3><p>${a("vaka-dimosag.the-engine-comes-apart-around-its")}</p></div>
              <div class="c-pin__step" data-step="1"><h3>${a("vaka-dimosag.cut-open")}</h3><p>${a("vaka-dimosag.a-section-through-the-block-shows")}</p></div>
              <div class="c-pin__step" data-step="2"><h3>${a("vaka-dimosag.four-circuits")}</h3><p>${a("vaka-dimosag.air-fuel-coolant-and-exhaust-drawn")}</p></div>
            </div>
          </div>
          <div class="dm-legend num" data-legend aria-hidden="true">${s}</div>
          <p class="dm-tag">${a("vaka-dimosag.re-creation-a-generic-inline-diesel")}</p>
        </div>
      </section>
      ${e.full({img:"media/dimosag/section.jpg",title:a("vaka-dimosag.section-view"),cap:a("vaka-dimosag.re-creation-the-generic-engine-cut-open"),alt:a("vaka-dimosag.re-creation-a-generic-inline-diesel-engine")},a("vaka-dimosag.section"))}
      <section class="c-pin dm-lesson" data-chapter="${a("vaka-dimosag.a-lesson")}" data-gl="procedure" style="height:300vh">
        <div class="c-pin__sticky">
          <div class="ui ui-card ui-task" data-ui="0">
            <header><span>${a("vaka-dimosag.fuel-system")}</span><span>${a("vaka-dimosag.lesson")}</span></header>
            <h4>${a("vaka-dimosag.follow-the-fuel")}</h4>
            <ol>
              <li class="done">${a("vaka-dimosag.find-the-fuel-filter")}</li><li class="done">${a("vaka-dimosag.follow-the-low-pressure-line")}</li><li class="now" data-now="${a("vaka-dimosag.current-step")}">${a("vaka-dimosag.find-the-injection-pump")}</li>
              <li>${a("vaka-dimosag.trace-one-high-pressure-line")}</li><li>${a("vaka-dimosag.find-its-injector")}</li>
            </ol>
            <footer><span class="num">${a("vaka-dimosag.step-3-of-8")}</span><span>${a("vaka-dimosag.trainee-2")}</span></footer>
            <div class="bar"><i></i></div>
          </div>
          <div class="ui ui-card ui-part" data-ui="1">
            <h5>${a("vaka-dimosag.injection-pump")}</h5>
            <span class="k">${a("vaka-dimosag.system")}</span><span class="v">${a("vaka-dimosag.fuel")}</span>
            <span class="k">${a("vaka-dimosag.view")}</span><span class="v">${a("vaka-dimosag.highlighted")}</span>
            <span class="k">${a("vaka-dimosag.others")}</span><span class="v">${a("vaka-dimosag.dimmed")}</span>
          </div>
          <div class="ui ui-card ui-note" data-ui="2"><span class="dot">✓</span><b>${a("vaka-dimosag.step-done")}</b><span>${a("vaka-dimosag.the-instructor-sees-it-on-the")}</span></div>
          <div class="c-pin__copy" style="bottom:12vh">
            <p class="c-label"><b>03</b>${a("vaka-dimosag.a-lesson")}</p>
            <div style="position:relative;height:190px">
              <div class="c-pin__step is-on" data-pstep><h3>${a("vaka-dimosag.introduction-and-maintenance")}</h3><p>${a("vaka-dimosag.the-application-introduces-the-engine-and")}</p></div>
            </div>
          </div>
          <p class="dm-tag dm-tag--r">${a("vaka-dimosag.re-creation-invented-interface")}</p>
        </div>
      </section>
      <section class="c-sec c-split grid12" data-chapter="${a("vaka-dimosag.details")}">
        <div class="c-split__text"><p class="c-label"><b>04</b>${a("vaka-dimosag.details")}</p><h2>${a("vaka-dimosag.close-enough-to-read")}</h2><p>${a("vaka-dimosag.every-part-on-the-generic-engine")}</p></div>
        <div class="c-split__media"><div class="c-media c-media--r169 reveal-clip" data-video="media/dimosag/loop.mp4" data-poster="media/dimosag/loop.jpg"></div><p class="c-cap"><b>${a("vaka-dimosag.re-creation")}</b><span>${a("vaka-dimosag.the-generic-engine-turning-over-on")}</span></p></div>
      </section>
      <section class="c-sec dm-det grid12">
        <figure class="c-media reveal-clip"><img src="${A("media/dimosag/turbo.jpg")}" alt="${a("vaka-dimosag.re-creation-turbocharger-and-exhaust-manifold-of")}" loading="lazy" decoding="async"></figure>
        <figure class="c-media reveal-clip"><img src="${A("media/dimosag/pump.jpg")}" alt="${a("vaka-dimosag.re-creation-injection-pump-and-fuel-lines")}" loading="lazy" decoding="async"></figure>
        <p class="c-cap"><b>${a("vaka-dimosag.re-creation")}</b><span>${a("vaka-dimosag.turbocharger-side-and-fuel-side-of")}</span></p>
      </section>
      <section class="c-sec dm-two grid12" data-chapter="${a("vaka-dimosag.two-systems")}">
        <div class="cx-head grid12"><p class="c-label"><b>05</b>${a("vaka-dimosag.two-systems")}</p><h2>${a("vaka-dimosag.an-application-and-a-classroom-to")}</h2></div>
        <div class="dm-two__c dm-two__c--a"><span class="num">DİMOSAG</span><h3>${a("vaka-dimosag.diesel-engine-vr-application")}</h3><p>${a("vaka-dimosag.the-engine-itself-in-virtual-reality")}</p></div>
        <div class="dm-two__c dm-two__c--b"><span class="num">MASGED</span><h3>${a("vaka-dimosag.machinery-vr-classroom")}</h3><p>${a("vaka-dimosag.the-classroom-the-application-runs-in")}</p></div>
      </section>
      ${e.full({img:"media/dimosag/classroom.jpg",title:a("vaka-dimosag.the-classroom"),cap:a("vaka-dimosag.re-creation-a-generic-vr-classroom-with"),alt:a("vaka-dimosag.re-creation-a-bright-white-classroom-with")},a("vaka-dimosag.classroom"))}
      ${e.split({img:"media/dimosag/station.jpg",label:a("vaka-dimosag.station"),h:a("vaka-dimosag.a-headset-at-every-seat"),p:a("vaka-dimosag.each-trainee-works-at-a-station"),capTitle:a("vaka-dimosag.re-creation"),cap:a("vaka-dimosag.one-headset-station-in-the-generic"),alt:a("vaka-dimosag.re-creation-a-white-standalone-headset-resting")},!0,"","06")}
      ${e.numbers(c,"07")}
      ${e.credits(c)}
      ${e.next(o)}`},numbers:{label:a("vaka-dimosag.outcome"),h:a("vaka-dimosag.two-systems-accepted-by-the-school"),items:[[a("vaka-dimosag.systems-accepted"),"2",a("vaka-dimosag.dimosag-and-masged")],[a("vaka-dimosag.acceptance"),a("vaka-dimosag.3-oct"),"2024"]]},credits:[[a("vaka-dimosag.employer"),"BİTES Defence & Aerospace"],[a("vaka-dimosag.client"),a("vaka-dimosag.naval-petty-officer-vocational-school-deniz")],[a("vaka-dimosag.partner"),"BMC POWER"],[a("vaka-dimosag.accepted"),a("vaka-dimosag.3-october-2024")],[a("vaka-dimosag.role"),a("vaka-dimosag.senior-game-developer-product-engineer")],[a("vaka-dimosag.systems"),a("vaka-dimosag.dimosag-diesel-engine-vr-application-masged")],[a("vaka-dimosag.setup"),a("vaka-dimosag.pc-instructor-console-several-headsets-spectator")],[a("vaka-dimosag.stack"),a("vaka-dimosag.unity-c-mirror-openxr")]],enter(o,c,e,s){const d=S(c);$.to(e.intro,{v:1,duration:s.shared?3:2.6,delay:s.shared?.2:0,ease:"power3.inOut",onUpdate:()=>{window.scrollY<40&&d.shot("front","hero",e.intro.v)}})},init(o,c,e,s){const{stage:d}=c;L(o,s);const n=S(c);d.setController(n);const g=[...o.querySelectorAll("[data-gl]")],v=new Set;g.forEach(t=>e({trigger:t,start:"top bottom",end:"bottom top",onToggle:i=>{i.isActive?v.add(t):v.delete(t),d.show(v.size>0)}})),d.show(!0),s.intro={v:0},n.shot("front","hero",0),e({trigger:g[0],start:"top top",end:"bottom top",scrub:!0,onUpdate:t=>{s.intro.v<1||s.active3d||n.shot("hero","heroWide",t.progress)}});const h=o.querySelector('[data-gl="exploded"]'),W=[...h.querySelectorAll("[data-step]")],x=h.querySelector("[data-legend]"),j=[...x.querySelectorAll("[data-flow]")],T=h.querySelector("[data-labels]"),w=["front","cover","head","intake","fuel","block","sump","exhaust","turbo","housing"].map(t=>{const i=document.createElement("div");return i.className="mlabel",i.dataset.k=t,T.appendChild(i),i});let u=0;e({trigger:h,start:"top top",end:"bottom bottom",scrub:!0,onToggle:t=>{t.isActive?s.active3d="ex":s.active3d==="ex"&&(s.active3d=null)},onUpdate:t=>{const i=u=t.progress,m=y.find(p=>i<=p[3])||y[y.length-1];n.shot(m[0],m[1],Math.min(1,Math.max(0,(i-m[2])/(m[3]-m[2]))));const r=i<.38?0:i<.5?1:2;W.forEach((p,b)=>p.classList.toggle("is-on",b===r)),x.classList.toggle("is-on",i>.5);const l=i<.55?-1:i<.65?0:i<.75?1:i<.85?2:i<.93?3:4;j.forEach((p,b)=>p.classList.toggle("is-on",l===4||l===b))}}),e({trigger:h,start:"top bottom",end:"top top",scrub:!0,onUpdate:()=>{s.active3d!=="ex"&&s.intro.v>=1&&window.scrollY>innerHeight*.6&&n.shot("heroWide","heroWide",0)}});const _=()=>{if(s.active3d!=="ex"){w.forEach(r=>r.classList.remove("is-on"));return}const t=n.moduleScreen(innerWidth,innerHeight),i=u>.12&&u<.4,m=innerWidth<760;w.forEach(r=>{const l=t.find(p=>p.key===r.dataset.k);l&&(r.firstChild||(r.innerHTML=`<span>${l.name}</span>`,q(r)),r.style.transform=`translate(${l.x-4}px, ${l.y-12}px)`,r.classList.toggle("is-on",i&&!l.behind&&l.x>40&&l.x<innerWidth-150&&l.y>90&&(!m||["head","turbo","sump","front","intake"].includes(r.dataset.k))))})};$.ticker.add(_),s.tickers.push(_);const k=o.querySelector('[data-gl="procedure"]'),f=[...k.querySelectorAll("[data-ui]")],E=$.timeline({paused:!0});E.fromTo(f[0],{opacity:0,x:-60},{opacity:1,x:0,duration:1,ease:"expo.out"},.1).fromTo(f[1],{opacity:0,x:60},{opacity:1,x:0,duration:1,ease:"expo.out"},1).fromTo(f[2],{opacity:0,y:30},{opacity:1,y:0,duration:1,ease:"expo.out"},2).to({},{duration:.6}),e({trigger:k,start:"top top",end:"bottom bottom",scrub:!0,onToggle:t=>{t.isActive?s.active3d="pr":s.active3d==="pr"&&(s.active3d=null)},onUpdate:t=>{n.shot("lesson","pump",Math.min(1,t.progress*1.6)),E.progress(t.progress)}}),e({trigger:k,start:"top bottom",end:"top top",scrub:!0,onUpdate:()=>{s.active3d||n.shot("lesson","lesson",0)}})},destroy(o){o._refitOff?.(),o.active3d=null}};export{P as default};
