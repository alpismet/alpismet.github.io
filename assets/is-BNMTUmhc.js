import{m as e,g as w,P as i,S as h,b as m}from"./main-Ce8oV9i4.js";import o from"./ana-DPQ6r9yn.js";import{i as _,c as g}from"./devam-DRyTPrgf.js";import"./index-Q5qIb-sJ.js";import"./aci-BMkSGiAF.js";import"./three.module-D3WW0JWo.js";import"./RoundedBoxGeometry-DRH7-6RU.js";import"./oyunlar-COPFHa0W.js";import"./dalga-ypAkDdeF.js";const $=s=>{const r=document.createElement("template");return r.innerHTML=s.trim(),m(r.content.firstElementChild)},p=s=>String(s).padStart(2,"0"),k=[["xr",e("is.vr-and-simulation")],["games",e("is.games")],["product",e("is.product")],["tools",e("is.tools")]],q={key:"work",title:e("is.work-ismet-alp"),setupPreview:o.setupPreview,setupThumbs:o.setupThumbs,setupGrid:o.setupGrid,setupSwitch:o.setupSwitch,sharedFrom:o.sharedFrom,render(){const s=i.map((a,t)=>`
      <a class="row" href="work/${a.slug}/" data-i="${t}" data-cursor="${e("is.view-case")}" style="--accent:${a.accent}">
        <span class="row__tick"></span>
        <span class="row__year num">${a.year}</span>
        <span class="row__title">${a.title}</span>
        <span class="row__thumb" data-thumb="${t}"></span>
        <span class="row__line">${a.line}</span>
        <span class="row__kind">${a.kind}</span>
      </a>`).join(""),r=i.map((a,t)=>`
      <a class="gcard${t%2?" gcard--r":""}" href="work/${a.slug}/" data-i="${t}" data-cursor="${e("is.open")}" style="--accent:${a.accent}">
        <span class="gcard__media rip" data-card="${t}"></span>
        <span class="gcard__meta">
          <span class="gcard__n num">${p(t+1)}</span>
          <span class="gcard__title">${a.title}</span>
          <span class="gcard__line">${a.line}</span>
          <span class="gcard__kind num">${a.kind}, ${a.year}</span>
        </span>
      </a>`).join(""),l=k.map(([a,t])=>`<li><b class="num">${p(i.filter(n=>n.area===a).length)}</b>${t}</li>`).join("");return $(`
      <main class="view view--work">
        <section class="wk-hero">
          <p class="c-label"><b>${e("is.work")}</b>${e("is.0-projects-20182026",i.length)}</p>
          <h1 class="wk-hero__title"><span class="line"><span>${e("is.work")}</span></span></h1>
          <p class="wk-hero__lead">${e("is.much-of-my-work-from-naval")}</p>
          <ul class="wk-hero__areas">${l}</ul>
        </section>
        <section class="work work--page" id="work" data-work>
          <div class="work__head">
            <h2 class="sr-only">${e("is.all-projects")}</h2>
            <div class="work__tools">
              <p class="work__all">${e("is.showing")} <i></i> <span class="num">${i.length}</span> ${e("is.projects")}</p>
              <div class="vsw" role="group" aria-label="${e("is.layout")}" data-vsw>
                <span class="vsw__pill" aria-hidden="true"></span>
                <button type="button" data-view="grid" aria-pressed="false" data-cursor-link>${e("is.grid")}</button>
                <button type="button" data-view="list" aria-pressed="true" data-cursor-link>${e("is.list")}</button>
              </div>
            </div>
          </div>
          <div class="work__views" data-views>
            <div class="work__list" data-list>${s}</div>
            <div class="work__grid" data-grid hidden>${r}</div>
          </div>
        </section>
        ${g()}
      </main>`)},init(s){const r=this.el=s.el;this.ctx=s,this.triggers=[];const l=u=>{const c=h.create(u);return this.triggers.push(c),c};s.stage.show(!1);const a=matchMedia("(pointer: coarse)").matches,t=r.querySelector("[data-list]"),n=r.querySelector("[data-grid]"),d=[...t.querySelectorAll(".row")];a?this.setupThumbs(t):this.setupPreview(t,d),this.setupGrid(n,l,a),this.setupSwitch(r,t,n,"list"),this.offOnward=_(r,s,this)},enter(){const s=this.el,r=w.timeline({delay:.1});return r.from(s.querySelectorAll(".wk-hero__title .line > span"),{yPercent:105,duration:1.4,ease:"expo.out"},0).fromTo(s.querySelectorAll(".wk-hero .c-label, .wk-hero__lead, .wk-hero__areas li"),{opacity:0,y:16},{opacity:1,y:0,duration:1,ease:"expo.out",stagger:.06,clearProps:"opacity,transform"},.3).fromTo(s.querySelectorAll(".work__list .row"),{opacity:0,y:30},{opacity:1,y:0,duration:1.1,ease:"expo.out",stagger:.05,clearProps:"opacity,transform"},.45),r},destroy(){this.triggers?.forEach(s=>s.kill()),this.cleanupPreview?.(),this.gridOff?.forEach(s=>s?.()),this.offOnward?.(),window.removeEventListener("resize",this.onResize),document.removeEventListener("localechange",this.onResize)}};export{q as default};
