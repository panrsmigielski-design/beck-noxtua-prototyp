/* v3: panel źródeł wysuwa się przy pierwszym przypisie, numery przypisów pojawiają się kolejno. v2 (NextGen 14.12: szarfa, „Ogólna”, sygnet Becka). Pełna animacja Research w układzie tabletu i telefonu: obudowa aplikacji (menu, nagłówek, panel źródeł) + ResearchFlow w środku.
   Użycie: const a = ResearchFull.create(host, { layout:'tablet'|'mobile', loop:true }); a.play(); a.final();
   Wymaga gsap.min.js i research-flow.js. */
(function(){
const CSS = `
.rx{text-align:left;position:absolute;inset:0;overflow:hidden;background:#f6f6f7;font-family:"DM Sans",system-ui,sans-serif;color:#1c2024;font-size:14px;line-height:20px}
.rx *{box-sizing:border-box}.rx svg{display:block;flex:none}
.rx-ico{width:32px;height:32px;border-radius:8px;display:grid;place-items:center;color:#6b6f76}
.rx-ico.on{background:#e9e9ec;color:#1c2024}
.rx-av{width:26px;height:26px;border-radius:50%;background:#1d0f1f;color:#fff;font-size:10px;font-weight:500;display:grid;place-items:center}
.rx-mark{color:#1d0f1f;height:24px;display:grid;place-items:center}
.rx{background:#fff}
.rx-top{position:absolute;left:0;right:0;top:0;height:48px;display:flex;align-items:center;gap:8px;padding:0 10px 0 34px;border-bottom:1px solid #f0f0f2;background:#fff;z-index:2}
.rx-crumb{flex:1;min-width:0;display:flex;align-items:center;gap:6px;font-size:13px}
.rx-crumb .muted{color:#6b6f76;flex:none}.rx-crumb .t{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rx-sp{width:20px;height:20px;border-radius:50%;flex:none;background:radial-gradient(circle at 35% 35%,#d8d1c8,#a99f95)}
.rx-flow{z-index:1;position:absolute;left:0;right:0;top:48px;bottom:0}
.rx-flow .rf{background:transparent}
.rx-sygnet{z-index:0;position:absolute;right:1px;bottom:1px;width:39%;max-width:330px;aspect-ratio:330/332;pointer-events:none}
.rx-szarfa{position:absolute;left:12px;top:0;width:12px;height:44px;background:#c7000a;border-radius:0 0 3px 3px;z-index:3}
.rx-panel{position:absolute;top:0;bottom:0;right:0;width:var(--pw);background:#fff;border-left:1px solid #ececef;box-shadow:-18px 0 40px -24px rgba(20,10,21,.35);padding:14px 12px;z-index:3}
.rx-m{--pw:52%}.rx-t{--pw:300px}
.rx-panel h5{margin:0 0 10px;font-size:13px;font-weight:500;display:flex;justify-content:space-between}
.rx-panel h5 span{color:#6b6f76;font-weight:400}
.rx-tabs{display:grid;grid-template-columns:1fr 1fr;background:#f4f4f5;border-radius:9px;padding:3px;font-size:13px;text-align:center;margin-bottom:12px}
.rx-tabs span{padding:4px 0;border-radius:7px;color:#6b6f76}.rx-tabs span.on{background:#fff;color:#1c2024;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.rx-src{display:flex;gap:8px;font-size:13px;line-height:18px}
.rx-src small{display:block;color:#6b6f76;font-size:12px;margin-bottom:6px}
.rx-n{display:flex;gap:4px;margin-top:6px}.rx-n span{font-size:11px;line-height:16px;min-width:16px;text-align:center;border-radius:4px;background:#f8f8f9;color:#6b6f76}
.rx-ico{width:32px;height:32px;border-radius:8px;display:grid;place-items:center;color:#6b6f76;flex:none}
`;
const I = {
  panel:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/></svg>',
  plus:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  chat:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  hist:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>',
  skill:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M13 3 5 14h6l-1 7 8-11h-6z"/></svg>',
  panelR:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/></svg>',
  menu:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  link:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6b6f76" stroke-width="1.6" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
};
const SRC = `<h5>Postęp <span>2/2</span></h5><div class="rx-tabs"><span class="on">Źródła 1</span><span>Pliki</span></div>
  <div class="rx-src">${I.link}<div><small>Źródła prawne · 1</small>Ustawa o ochronie praw lokatorów, mieszkaniowym zasobie gminy i o zmianie Kodeksu cywilnego, art. 11<div class="rx-n"><span>1</span><span>2</span><span>3</span></div></div></div>`;
let cssDone=false;

function create(host, opts={}){
  if(!cssDone){ const s=document.createElement('style'); s.textContent=CSS; document.head.appendChild(s); cssDone=true; }
  const mobile = opts.layout === 'mobile';
  const root=document.createElement('div'); root.className='rx '+(mobile?'rx-m':'rx-t'); root.setAttribute('aria-hidden','true');
  root.innerHTML = `
    <div class="rx-top"><span class="rx-ico">${I.panel}</span><span class="rx-crumb"><span class="rx-sp"></span><span class="muted">Ogólna</span><span class="muted">/</span><span class="t">Okres wypowiedzenia najmu mieszkania</span></span><span class="rx-ico">${I.panelR}</span></div>
    <img class="rx-sygnet" src="${opts.base||''}assets/img/nextgen/research-anim-v2/sygnet.webp" alt=""><span class="rx-szarfa"></span>
    <div class="rx-flow"></div><div class="rx-panel">${SRC}</div>`;
  host.appendChild(root);
  const panel = root.querySelector('.rx-panel'), sz = root.querySelector('.rx-szarfa');
  // panel źródeł wysuwa się z prawej nad czatem – jak w aplikacji
  const nums = [...panel.querySelectorAll('.rx-n span')];
  const open = (instant) => { gsap.to(panel, { xPercent:0, x:0, duration:instant?0:.8, ease:'expo.out' }); if (instant) gsap.set(nums, { opacity:1, scale:1 }); };
  const pop = (i) => nums[i] && gsap.to(nums[i], { opacity:1, scale:1, duration:.45, ease:'back.out(2)', delay:.15 });
  const close = () => { gsap.killTweensOf([panel, ...nums]); gsap.set(panel, { xPercent:100, x:12 }); gsap.set(nums, { opacity:0, scale:.6 }); };
  close();
  const flow = ResearchFlow.create(root.querySelector('.rx-flow'), { questions:2, pointer:'touch', inlineSource:false, chrome:false, loop:opts.loop, onSource:open, onFootnote:pop, onReset:()=>{ close(); gsap.set(sz,{ y:0, opacity:1 }); }, onSend:(instant)=>gsap.to(sz,{ y:-60, opacity:0, duration:instant?0:.35, ease:'power2.in' }) });
  return { root, play:()=>flow.play(), final:()=>flow.final(), first:()=>flow.first(), stop:()=>flow.stop(), get timeline(){ return flow.timeline; } };
}
window.ResearchFull = { create };
})();
