import{a as $,m as a,u as x}from"./main-B9fyxY_B.js";import{b as E,s as S}from"./kare-BmlygBmL.js";import"./index-CSMJB-rO.js";const f=t=>x(t),v=[[a("vaka-tummer.set-the-scene"),a("vaka-tummer.scenario-starts"),a("vaka-tummer.trainee-starts-at-the-entrance"),0],[a("vaka-tummer.mark-the-work-zone"),a("vaka-tummer.always"),a("vaka-tummer.show-the-zone-boundary"),0],[a("vaka-tummer.warn-on-entry"),a("vaka-tummer.trainee-enters-the-zone"),a("vaka-tummer.show-a-warning-pause-the-task"),1],[a("vaka-tummer.lead-to-the-safe-point"),a("vaka-tummer.warning-seen"),a("vaka-tummer.show-the-route-to-the-safe"),2],[a("vaka-tummer.finish"),a("vaka-tummer.safe-point-reached"),a("vaka-tummer.record-the-result-end"),2]],z=t=>.06+t*.17,p=[a("vaka-tummer.check-your-protective-equipment"),a("vaka-tummer.walk-to-the-marked-zone"),a("vaka-tummer.stop-at-the-barrier-tape"),a("vaka-tummer.wait-for-the-supervisors-signal")],C='<svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';function A(){const t=v.map(([r,u,o],s)=>`<li data-tm-s="${s}"><header><b>${s+1}</b><span>${r}</span></header><p><i>${a("vaka-tummer.when")}</i><span>${u}</span></p><p><i>${a("vaka-tummer.then")}</i><span>${o}</span></p></li>`).join(""),i=[1,2,3].map(r=>`<img src="${f(`media/tummer/ed-${r}.jpg`)}" alt="" loading="lazy" decoding="async" data-tm-v="${r-1}">`).join("");return`<div class="tm-ed" data-tm-ed aria-hidden="true">
    <header class="tm-ed__bar"><span class="tm-ed__dots"><i></i><i></i><i></i></span><span>${a("vaka-tummer.scenario-editor")}</span><span class="tm-ed__file">${a("vaka-tummer.practice-scenario")}</span></header>
    <div class="tm-ed__list"><p class="tm-ed__h">${a("vaka-tummer.steps")}<span data-tm-count>${a("vaka-tummer.0-steps")}</span></p><ol>${t}</ol><p class="tm-ed__add">${a("vaka-tummer.add-step")}</p></div>
    <div class="tm-ed__view">${i}
      <div class="tm-ed__chips"><span data-tm-chip="0">${a("vaka-tummer.zone")}</span><span data-tm-chip="1">${a("vaka-tummer.warning")}</span><span data-tm-chip="2">${a("vaka-tummer.route")}</span></div>
      <span class="tm-ed__test" data-tm-test>${a("vaka-tummer.test-in-headset")}</span>
    </div>
  </div>`}const K={line:a("vaka-tummer.a-vr-occupational-safety-platform-for-marble"),meta:[[a("vaka-tummer.employer"),"TÜMMER"],[a("vaka-tummer.dates"),a("vaka-tummer.november-2021-april-2022")],[a("vaka-tummer.role"),a("vaka-tummer.game-tools-developer-contract-remote")],[a("vaka-tummer.project"),a("vaka-tummer.eu-funded-206000-budget")]],hero:{video:"media/tummer/hero.mp4",poster:"media/tummer/hero.jpg"},nextImg:"media/tummer/next.jpg",brief:{lead:a("vaka-tummer.marble-quarries-are-dangerous-places-to"),cols:[[a("vaka-tummer.the-project"),a("vaka-tummer.an-eu-funded-project-with-a-budget")],[a("vaka-tummer.my-part"),a("vaka-tummer.i-built-the-vr-training-platform")]]},build(t,i,r){const u=p.map((o,s)=>`<li data-tm-c="${s}"><i>${C}</i><span>${o}</span></li>`).join("");return`
      ${r.hero(t,i)}
      ${r.brief(i,"01")}
      ${r.full({img:"media/tummer/wide.jpg",title:a("vaka-tummer.the-quarry"),cap:a("vaka-tummer.re-creation-a-generic-open-pit-marble-quarry"),alt:a("vaka-tummer.re-creation-an-open-pit-marble-quarry-seen")},a("vaka-tummer.the-quarry"))}
      <section class="c-pin c-seq tm-dive" data-chapter="${a("vaka-tummer.in-the-headset")}" data-tm-dive style="height:420vh">
        <div class="c-pin__sticky">
          <canvas class="c-seq__cv" data-seq aria-label="${a("vaka-tummer.re-creation-the-view-descends-from-above")}"></canvas>
          <div class="c-seq__shade"></div>
          <div class="tm-panel" data-tm-panel aria-hidden="true">
            <header><span>${a("vaka-tummer.task")}</span><span class="num" data-tm-pn>${a("vaka-tummer.1-of-4")}</span></header>
            <ol>${u}</ol>
          </div>
          <p class="c-seq__tag">${a("vaka-tummer.re-creation-a-trainees-view-in-vr")}</p>
          <div class="c-pin__copy">
            <p class="c-label"><b>02</b>${a("vaka-tummer.in-the-headset")}</p>
            <div style="position:relative;height:200px">
              <div class="c-pin__step is-on" data-sstep><h3>${a("vaka-tummer.a-quarry-in-vr")}</h3><p>${a("vaka-tummer.the-headset-puts-the-user-in")}</p></div>
              <div class="c-pin__step" data-sstep><h3>${a("vaka-tummer.down-to-the-floor")}</h3><p>${a("vaka-tummer.in-this-re-creation-the-view-comes")}</p></div>
              <div class="c-pin__step" data-sstep><h3>${a("vaka-tummer.step-by-step")}</h3><p>${a("vaka-tummer.a-floating-panel-lists-the-task")}</p></div>
            </div>
          </div>
          ${S([[0,a("vaka-tummer.above")],[.45,a("vaka-tummer.floor")],[.78,a("vaka-tummer.task")],[1,a("vaka-tummer.done")]])}
        </div>
      </section>
      <section class="c-pin tm-edit" data-chapter="${a("vaka-tummer.scenario-editor")}" data-tm-edit style="height:400vh">
        <div class="c-pin__sticky">
          <div class="tm-edit__head">
            <p class="c-label"><b>03</b>${a("vaka-tummer.scenario-editor")}</p>
            <h2>${a("vaka-tummer.scenarios-assembled-step-by-step")}</h2>
            <p>${a("vaka-tummer.i-built-a-visual-scenario-editor")}</p>
          </div>
          <div class="tm-edit__win">${A()}</div>
          <p class="tm-edit__cap"><b>${a("vaka-tummer.re-creation")}</b>${a("vaka-tummer.an-invented-editor-with-neutral-labels")}</p>
        </div>
      </section>
      ${r.split({video:"media/tummer/saw.mp4",poster:"media/tummer/saw.jpg",label:a("vaka-tummer.at-the-face"),h:a("vaka-tummer.accidents-recreated-before-they-happen"),p:a("vaka-tummer.in-the-projects-vr-simulations-accidents"),capTitle:a("vaka-tummer.re-creation"),cap:a("vaka-tummer.a-wire-saw-at-the-quarry")},!1,a("vaka-tummer.at-the-face"),"04")}
      <section class="c-sec tm-floor grid12" data-chapter="${a("vaka-tummer.the-floor")}">
        <div class="cx-head grid12"><p class="c-label"><b>05</b>${a("vaka-tummer.the-floor")}</p><h2>${a("vaka-tummer.blocks-machines-people")}</h2></div>
        ${[["floor",a("vaka-tummer.a-loader-and-a-truck-on")],["crane",a("vaka-tummer.a-derrick-crane-on-the-upper")],["block",a("vaka-tummer.cut-blocks-waiting-on-the-floor")]].map(([o,s])=>`<figure class="tm-floor__f"><div class="c-media c-media--r45 reveal-clip"><img src="${f(`media/tummer/${o}.jpg`)}" alt="${a("vaka-tummer.re-creation-0",s.toLowerCase())}" loading="lazy" decoding="async"></div><figcaption class="c-cap"><b>${a("vaka-tummer.re-creation")}</b><span>${s}.</span></figcaption></figure>`).join("")}
      </section>
      <section class="c-sec tm-time grid12" data-chapter="${a("vaka-tummer.the-project")}">
        <div class="cx-head grid12"><p class="c-label"><b>06</b>${a("vaka-tummer.the-project")}</p><h2>${a("vaka-tummer.from-the-headset-to-the-training")}</h2></div>
        <ol class="tm-time__row">
          <li><span class="num">${a("vaka-tummer.nov-2021")}</span><p>${a("vaka-tummer.my-contract-starts-platform-development-environment")}</p></li>
          <li><span class="num">${a("vaka-tummer.apr-2022")}</span><p>${a("vaka-tummer.two-monitoring-experts-from-the-ministry")}</p></li>
          <li><span class="num">${a("vaka-tummer.jun-2022")}</span><p>${a("vaka-tummer.trainings-are-held-in-mugla")}</p></li>
          <li><span class="num">${a("vaka-tummer.sep-2022")}</span><p>${a("vaka-tummer.the-project-is-presented-in-sivas")}</p></li>
        </ol>
      </section>
      ${r.numbers(i,"07")}
      ${r.credits(i)}
      ${r.next(t)}`},numbers:{label:a("vaka-tummer.outcome"),h:a("vaka-tummer.fourteen-complete-scenarios-seven-of-them"),items:[[a("vaka-tummer.complete-training-scenarios-i-built"),"14",""],[a("vaka-tummer.used-in-the-projects-training"),"7",""],[a("vaka-tummer.project-budget-eu-funded"),"€206,000",""],[a("vaka-tummer.provinces-with-trainings-in-2022"),"2",a("vaka-tummer.mugla-sivas")]]},credits:[[a("vaka-tummer.employer"),a("vaka-tummer.tummer-the-turkish-marble-and-natural")],[a("vaka-tummer.contract"),a("vaka-tummer.game-tools-developer-contract-remote")],[a("vaka-tummer.dates"),a("vaka-tummer.november-2021-april-2022")],[a("vaka-tummer.project"),a("vaka-tummer.safe-marble-quarry-operation-through-awareness")],[a("vaka-tummer.funding"),a("vaka-tummer.european-union-coordinated-by-the-ministry")],[a("vaka-tummer.my-part"),a("vaka-tummer.the-vr-training-platform-and-its")],[a("vaka-tummer.platform"),"VR"]],init(t,i,r,u){i.stage.show(!1),u.tm=[];const o=t.querySelector("[data-tm-dive]"),s=o.querySelector("[data-tm-panel]"),b=[...s.querySelectorAll("[data-tm-c]")],y=s.querySelector("[data-tm-pn]");let k=-1;u.tm.push(E(o,r,{seq:{path:"media/tummer/seq-dive/",count:120,mobileStep:2,ease:.16,focus:[.5,.55]},stepOf:m=>m<.3?0:m<.72?1:2,onUpdate:m=>{s.classList.toggle("is-on",m>.74);const e=m<.8?0:Math.min(p.length,Math.floor((m-.8)/.05)+1);e!==k&&(k=e,b.forEach((d,n)=>{d.classList.toggle("is-done",n<e),d.classList.toggle("is-now",n===Math.min(e,p.length-1))}),$(y,a("vaka-tummer.step-progress",Math.min(e+1,p.length),p.length)))}}));const l=t.querySelector("[data-tm-ed]"),_=t.querySelector("[data-tm-edit]"),w=[...l.querySelectorAll("[data-tm-s]")],q=[...l.querySelectorAll("[data-tm-v]")],j=[...l.querySelectorAll("[data-tm-chip]")],L=l.querySelector("[data-tm-count]"),M=l.querySelector("[data-tm-test]");let g=-1;r({trigger:_,start:"top top",end:"bottom bottom",scrub:!0,onRefresh:m=>h(m.progress),onUpdate:m=>h(m.progress)});function h(m){const e=v.filter((n,c)=>m>=z(c)).length;if(e===g)return;g=e,w.forEach((n,c)=>{n.classList.toggle("is-in",c<e),n.classList.toggle("is-cur",c===e-1)});const d=e?v[e-1][3]:0;q.forEach((n,c)=>n.classList.toggle("is-on",c===d)),j.forEach((n,c)=>n.classList.toggle("is-on",e>=[2,3,4][c])),$(L,a(e===1?"vaka-tummer.step-count-one":"vaka-tummer.step-count-many",e)),M.classList.toggle("is-on",e===v.length)}h(0)},destroy(t){t.tm?.forEach(i=>i.destroy()),t.tm=[]}};export{K as default};
