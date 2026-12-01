import{m as a,a as p}from"./main-Ce8oV9i4.js";import{b as k,s as m}from"./kare-DZmro7gE.js";import"./index-Q5qIb-sJ.js";const g=[[0,a("vaka-rl.early-training")],[.5,a("vaka-rl.mid-training")],[1,a("vaka-rl.late-training")]],d=r=>r<.34?0:r<.72?1:2,f={line:a("vaka-rl.many-agents-learning-to-drive-the"),meta:[[a("vaka-rl.project"),a("vaka-rl.personal-rd")],[a("vaka-rl.method"),a("vaka-rl.multi-agent-reinforcement-learning")],[a("vaka-rl.year"),a("vaka-rl.not-stated")],[a("vaka-rl.tools"),a("vaka-rl.not-stated")]],hero:{video:"media/rl/hero.mp4",poster:"media/rl/hero.jpg"},nextImg:"media/rl/next.jpg",brief:{lead:a("vaka-rl.a-personal-rd-project-ema-driving")},build(r,t,e){return`
      ${e.hero(r,t)}
      ${e.brief(t,"01")}
      <section class="c-pin c-seq rl-train" data-chapter="${a("vaka-rl.training")}" data-rl-train style="height:440vh">
        <div class="c-pin__sticky">
          <canvas class="c-seq__cv" data-seq aria-label="${a("vaka-rl.re-creation-many-identical-cars-on-one")}"></canvas>
          <div class="c-seq__shade"></div>
          <p class="c-seq__tag">${a("vaka-rl.re-creation")}</p>
          <div class="c-pin__copy">
            <p class="c-label"><b>02</b>${a("vaka-rl.training")}</p>
            <div class="rl-steps">
              <div class="c-pin__step is-on" data-sstep><h3>${a("vaka-rl.early-training-2")}</h3><p>${a("vaka-rl.every-car-starts-on-the-same")}</p></div>
              <div class="c-pin__step" data-sstep><h3>${a("vaka-rl.mid-training-2")}</h3><p>${a("vaka-rl.the-cars-are-learning-from-what")}</p></div>
              <div class="c-pin__step" data-sstep><h3>${a("vaka-rl.late-training-2")}</h3><p>${a("vaka-rl.many-agents-one-track-one-simulation")}</p></div>
            </div>
          </div>
          <p class="c-pin__count rl-count"><b data-stage>${a("vaka-rl.early-training")}</b></p>
          ${m(g.map(([l,s])=>[l,s]))}
        </div>
      </section>
      ${e.full({img:"media/rl/track.jpg",title:a("vaka-rl.the-track"),cap:a("vaka-rl.re-creation-one-closed-track-and-many"),alt:a("vaka-rl.re-creation-a-glowing-test-track-at")},a("vaka-rl.track"))}
      <section class="c-sec dn-pair rl-pair grid12" data-chapter="${a("vaka-rl.early-and-late")}">
        <div class="cx-head grid12"><p class="c-label"><b>03</b>${a("vaka-rl.early-and-late")}</p><h2>${a("vaka-rl.the-same-track-early-and-late")}</h2></div>
        <div class="dn-pair__row">
          <figure><div class="c-media c-media--r169 reveal-clip" data-tag="${a("vaka-rl.early-training")}" data-video="media/rl/early-720.mp4" data-poster="media/rl/early.jpg"></div><p class="c-cap"><b>${a("vaka-rl.early")}</b><span>${a("vaka-rl.re-creation-the-cars-leave-the-line")}</span></p></figure>
          <figure><div class="c-media c-media--r169 reveal-clip" data-tag="${a("vaka-rl.late-training")}" data-video="media/rl/late-720.mp4" data-poster="media/rl/late.jpg"></div><p class="c-cap"><b>${a("vaka-rl.late")}</b><span>${a("vaka-rl.re-creation-the-same-cars-later-in")}</span></p></figure>
        </div>
      </section>
      ${e.split({video:"media/rl/chase.mp4",poster:"media/rl/chase.jpg",label:a("vaka-rl.one-car"),h:a("vaka-rl.one-agent-among-many"),p:a("vaka-rl.each-car-on-the-track-is"),capTitle:a("vaka-rl.re-creation"),cap:a("vaka-rl.a-chase-view-of-one-car")},!1,a("vaka-rl.one-car"),"04")}
      <section class="c-sec rl-facts grid12" data-chapter="${a("vaka-rl.facts")}">
        <div class="rl-facts__head"><p class="c-label"><b>05</b>${a("vaka-rl.facts")}</p><h2>${a("vaka-rl.kept-short-on-purpose")}</h2><p>${a("vaka-rl.this-is-my-own-rampd-work")}</p></div>
        <dl class="rl-facts__list">
          <div><dt>${a("vaka-rl.project")}</dt><dd>${a("vaka-rl.personal-rampd")}</dd></div>
          <div><dt>${a("vaka-rl.subject")}</dt><dd>${a("vaka-rl.a-driving-simulator")}</dd></div>
          <div><dt>${a("vaka-rl.method")}</dt><dd>${a("vaka-rl.multi-agent-reinforcement-learning")}</dd></div>
          <div><dt>${a("vaka-rl.agents")}</dt><dd>${a("vaka-rl.many-on-the-same-track-at")}</dd></div>
        </dl>
      </section>
      ${e.credits(t)}
      ${e.next(r)}`},credits:[[a("vaka-rl.project"),a("vaka-rl.personal-rd")],[a("vaka-rl.subject"),a("vaka-rl.multi-agent-reinforcement-learning-driving-simulator")],[a("vaka-rl.year"),a("vaka-rl.not-stated")],[a("vaka-rl.tools"),a("vaka-rl.not-stated")],[a("vaka-rl.images"),a("vaka-rl.re-created-scenes-not-the-original-training")]],init(r,t,e,l){t.stage.show(!1),l.seqs=[];const s=r.querySelector("[data-rl-train]"),c=s.querySelector("[data-stage]"),v=[a("vaka-rl.early-training"),a("vaka-rl.mid-training"),a("vaka-rl.late-training")];let n=-1;l.seqs.push(k(s,e,{seq:{path:"media/rl/seq-train/",count:120,mobileStep:2,ease:.2,focus:[.5,.5]},stepOf:d,onUpdate:o=>{const i=d(o);i!==n&&(n=i,p(c,v[i]))}}))},destroy(r){r.seqs?.forEach(t=>t.destroy()),r.seqs=[]}};export{f as default};
