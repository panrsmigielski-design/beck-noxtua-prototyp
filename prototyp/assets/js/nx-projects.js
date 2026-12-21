/* Animacja Projektów NextGen: lista projektów → „Nowy Projekt” → pliki projektu (wiedza i pliki z czatów).
   NxProjects.create(host, { layout:'compact'|'desktop'|'tablet'|'mobile', loop, pointer }) → { play, first, final, stop, timeline }
   Teksty jak na ekranach „Projekty PL” w Figmie (12.2026). Wymaga gsap.min.js. */
(function(){
// wspólne tokeny ruchu – te same we wszystkich animacjach (Research v3, Interakcja, Analiza, Edytor, Projekty, Skills)
const M = { out:'expo.out', io:'power3.inOut', in:'power2.in', cam:'power2.inOut', fast:.25, mid:.45, slow:.8, climax:1.8, shift:8 };
const CSS = `
.pj{--ink:#1c2024;--muted:#6b6f76;--faint:#9a9da3;--line:#e6e6e9;--soft:#f4f4f5;--btn:#1d0f1f;--off:#8f8590;
  position:absolute;inset:0;overflow:hidden;background:#f6f6f7;color:var(--ink);font-family:"DM Sans",system-ui,sans-serif;font-size:14px;line-height:20px;text-align:left;-webkit-font-smoothing:antialiased}
.pj *{box-sizing:border-box}.pj svg{display:block;flex:none}
.pj-stage{position:absolute;left:0;top:0;transform-origin:0 0}.pj-cam{position:absolute;inset:0;transform-origin:0 0;will-change:transform}
.pj-side{position:absolute;left:0;top:0;bottom:0;width:280px;padding:20px 16px;display:flex;flex-direction:column}
.pj-mark{font-family:"Playfair Display",Georgia,serif;font-size:24px;display:flex;justify-content:space-between;align-items:center;padding:0 4px 0 8px;height:28px}
.pj-space{margin-top:20px;background:#efeff1;border-radius:12px;padding:8px 4px 4px}
.pj-space small{display:block;font-size:10px;letter-spacing:.08em;color:var(--muted);padding:0 8px 6px}
.pj-sw{background:#fff;border-radius:9px;box-shadow:0 1px 3px rgba(0,0,0,.08);padding:9px 12px;display:flex;align-items:center;gap:10px;white-space:nowrap;overflow:hidden}
.pj-sw .n{overflow:hidden;text-overflow:ellipsis;flex:1}
.pj-av{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#d8d1c8,#a99f95);flex:none;display:grid;place-items:center;color:#fff}
.pj-av.p{background:#5a5f69}
.pj-nav{margin-top:20px;display:flex;flex-direction:column;gap:2px}
.pj-row{padding:8px;border-radius:8px;display:flex;align-items:center;gap:10px;white-space:nowrap;overflow:hidden}
.pj-row.on{background:#e7e7ea}.pj-row .c{margin-left:auto;color:var(--muted);font-size:12px}
.pj-lab{font-size:12px;color:var(--muted);padding:16px 8px 6px}
.pj-chat{padding:8px;border-radius:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#3a3d42}
.pj-sp{flex:1}
.pj-acc{display:flex;align-items:center;gap:10px;padding:8px}.pj-acc small{display:block;font-size:12px;color:var(--muted);line-height:14px}
.pj-main{position:absolute;background:#fff;overflow:hidden}
.pj-d .pj-main{left:281px;top:16px;bottom:16px;right:16px;border-radius:16px;box-shadow:0 0 0 1px #ececef}
.pj-k .pj-main{inset:0}
.pj-t .pj-main,.pj-m .pj-main{left:0;right:0;top:52px;bottom:0}
.pj-top{position:absolute;left:0;right:0;top:0;height:52px;display:flex;align-items:center;gap:8px;padding:0 10px;border-bottom:1px solid #f0f0f2;background:#fff;z-index:3}
.pj-top .pj-sw{box-shadow:none;border:1px solid var(--line);padding:6px 10px;flex:1;max-width:260px}
.pj-ico{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;color:var(--muted);flex:none}
/* widok powitalny i pliki */
.pj-sygnet{position:absolute;z-index:0;right:max(1px,calc(50% - 290px));top:30%;width:330px;max-width:39%;aspect-ratio:330/332;pointer-events:none}
.pj-szarfa{position:absolute;left:15px;top:0;width:14px;height:52px;background:#c7000a;border-radius:0 0 3px 3px;z-index:3}
.pj-t .pj-szarfa,.pj-m .pj-szarfa,.pj-k .pj-szarfa{left:12px;width:12px;height:44px}
.pj-hello{z-index:1;position:absolute;inset:0;display:grid;place-items:center;align-content:center;gap:22px;text-align:center;padding:0 24px}
.pj-hello h3{margin:0;font-family:"Playfair Display",Georgia,serif;font-weight:400;font-size:var(--hl);line-height:1.2}
.pj-in{background:#fff;width:min(560px,100%);border:1px solid var(--line);border-radius:14px;box-shadow:0 10px 28px -14px rgba(20,10,21,.2);padding:10px 12px 8px;text-align:left;color:var(--faint)}
.pj-in .b{display:flex;justify-content:space-between;margin-top:14px}.pj-in .s{width:28px;height:28px;border-radius:8px;background:var(--btn)}
.pj-files{z-index:1;position:absolute;inset:0;padding:var(--fp);opacity:0}
.pj-fh{display:flex;align-items:flex-start;gap:16px}
.pj-fh h2{margin:0;font-family:"Playfair Display",Georgia,serif;font-weight:400;font-size:var(--h2);line-height:1.1}
.pj-add{margin-left:auto;background:var(--btn);color:#fff;border-radius:9px;padding:8px 14px;display:flex;gap:8px;align-items:center;font-size:13px;white-space:nowrap}
.pj-fd{color:var(--muted);font-size:13px;margin:8px 0 18px;max-width:520px}
.pj-know{background:#fff;border:1px solid var(--line);border-radius:14px;padding:6px 14px 4px;box-shadow:0 0 0 6px #f6f6f7,0 10px 28px -16px rgba(20,10,21,.3)}
.pj-kh{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--line);font-size:13px}
.pj-kh{white-space:nowrap}.pj-kh .tag{white-space:nowrap;font-size:11px;background:var(--soft);border-radius:999px;padding:1px 8px}.pj-kh .c{margin-left:auto;color:var(--muted);font-size:12px}
.pj-empty{padding:12px 0;color:var(--faint);font-size:13px}
.pj-file{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--line);font-size:13px;position:relative;overflow:hidden}
.pj-file:last-child{border-bottom:0}
.pj-file .m{margin-left:auto;color:var(--muted);font-size:11px;white-space:nowrap}
.pj-file .nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.pj-prog{position:absolute;left:0;bottom:0;height:2px;background:var(--btn);width:0}
.pj-fi{width:15px;height:17px;border-radius:2px;flex:none;font-size:5px;font-weight:700;color:#fff;display:grid;place-items:end center;padding-bottom:1px}
.pj-fi.pj-pdf{background:#e0474c}.pj-fi.pj-xls{background:#21a366}.pj-fi.pj-doc{background:#3f74e0}
.pj-zc{margin-top:16px}.pj-zc .h{display:flex;gap:8px;font-size:13px;padding:0 0 8px;border-bottom:1px solid var(--line)}.pj-zc .h small{color:var(--muted)}
.pj-zc .pj-file .l{color:var(--muted);font-size:12px;margin-left:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* lista projektów i okno */
.pj-pop{position:absolute;z-index:7;width:var(--pw);background:#fff;border:1px solid var(--line);border-radius:12px;box-shadow:0 20px 44px -18px rgba(20,10,21,.35);padding:8px;opacity:0;transform-origin:20% 0}
.pj-search{display:flex;align-items:center;gap:8px;color:var(--faint);padding:6px 8px 8px;border-bottom:1px solid var(--line);font-size:13px}
.pj-search .c{margin-left:auto;font-size:11px;border:1px solid var(--line);border-radius:6px;padding:0 6px}
.pj-pi{display:flex;align-items:center;gap:10px;padding:7px 8px;border-radius:8px}
.pj-pi b{display:block;font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pj-pi small{display:block;color:var(--muted);font-size:11px;line-height:14px}
.pj-pi.hv{background:var(--soft)}
.pj-pl{font-size:10px;letter-spacing:.08em;color:var(--muted);padding:8px 8px 4px}
.pj-np{display:flex;align-items:center;gap:10px;padding:8px;border-top:1px solid var(--line);margin-top:4px}
.pj-ov{position:absolute;inset:0;z-index:8;background:rgba(20,10,21,.28);opacity:0}
.pj-dlg{position:absolute;z-index:9;left:50%;top:50%;width:var(--dw);background:#fff;border-radius:14px;box-shadow:0 30px 60px -20px rgba(20,10,21,.45);padding:16px 18px;opacity:0}
.pj-dlg h4{margin:0 0 14px;font-family:"Playfair Display",Georgia,serif;font-weight:400;font-size:20px;display:flex;justify-content:space-between}
.pj-dlg label{display:block;font-size:12px;margin:0 0 4px}
.pj-fld{border:1px solid var(--line);border-radius:9px;padding:8px 10px;min-height:36px;margin-bottom:12px;font-size:13px;white-space:nowrap;overflow:hidden}
.pj-fld.on{border-color:#1c2024;box-shadow:0 0 0 3px rgba(29,15,31,.08)}
.pj-fld .ph{color:var(--faint)}
.pj-caret{display:inline-block;width:1.5px;height:15px;background:var(--ink);vertical-align:-3px;margin-left:1px}
.pj-df{display:flex;align-items:center;gap:10px;font-size:12px;color:var(--muted);margin-top:4px}
.pj-df .an,.pj-df .go{white-space:nowrap;flex:none}
.pj-df .an{margin-left:auto;border:1px solid var(--line);border-radius:8px;padding:5px 10px;color:var(--ink)}
.pj-df .go{background:var(--off);color:#fff;border-radius:8px;padding:5px 10px;transition:background .25s}.pj-df .go.on{background:var(--btn)}
.pj-arrow{position:absolute;left:0;top:0;width:20px;height:20px;pointer-events:none;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35));opacity:0;z-index:20}
.pj-tap{position:absolute;left:0;top:0;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:rgba(29,15,31,.18);border:2px solid rgba(29,15,31,.35);pointer-events:none;opacity:0;z-index:20}
.pj.is-narrow .pj-file .m,.pj.is-narrow .pj-zc .l{display:none}
.pj.is-narrow .pj-fd{display:none}
.pj.is-narrow .pj-kh .tag{display:none}
`;
let cssDone=false;
const I={
  side:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/></svg>',
  ud:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m8 9 4-4 4 4M8 15l4 4 4-4"/></svg>',
  plus:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  file:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/></svg>',
  hist:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>',
  skill:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M13 3 5 14h6l-1 7 8-11h-6z"/></svg>',
  user:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="9" r="3.5"/><path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5"/></svg>',
  find:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg>',
  scale:'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 4v16M6 20h12M5 8h14M5 8l-2 6h4zM19 8l-2 6h4z"/></svg>',
  x:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  lock:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  trash:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9a9da3" stroke-width="1.6" stroke-linecap="round"><path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/></svg>',
  menu:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  arrow:'<svg class="pj-arrow" viewBox="0 0 24 24"><path d="M5 2.5v17.2l4.3-4.1 2.9 6.6 2.7-1.2-2.8-6.5H18L5 2.5Z" fill="#111" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>'
};
const NAME='Licencja na oprogramowanie – dekompilacja';
const DESC='Spór o zakaz dekompilacji w umowie licencyjnej';
const FILES=[['pdf','Umowa_licencyjna.pdf','33 kB · 2 gru'],['pdf','Korespondencja_z_licencjodawcą.pdf','30 kB · 2 gru'],['xls','Wykaz_modułów.xlsx','5,1 kB · 2 gru']];
const CHAT='Spójność memo z umową i korespondencją';
const fi=t=>`<span class="pj-fi pj-${t}">${t==='xls'?'XLSX':t==='doc'?'DOCX':'PDF'}</span>`;
function typing(text){let seed=5;const r=()=>(seed=(seed*9301+49297)%233280)/233280;return [...text].map(ch=>{let d=(.022+r()*.022)*.6;if(ch===' ')d+=.03*.6;return d;});}

function create(host,o={}){
  if(!cssDone){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);cssDone=true;}
  const L=o.layout||'desktop', desk=L==='desktop', compact=L==='compact', touch=o.pointer==='touch'||L==='tablet'||L==='mobile';
  const root=document.createElement('div'); root.className='pj '+({desktop:'pj-d',compact:'pj-k',tablet:'pj-t',mobile:'pj-m'})[L]; root.setAttribute('aria-hidden','true');
  const sw=`<div class="pj-sw" data-sw><span class="pj-av"></span><span class="n">Ogólna</span><span style="color:#6b6f76">${I.ud}</span></div>`;
  const main=`<div class="pj-main"><img class="pj-sygnet" src="${o.base||''}assets/img/nextgen/research-anim-v2/sygnet.webp" alt=""><span class="pj-szarfa"></span>
      <div class="pj-hello"><h3>Cześć,<br>co mogę dla Ciebie zrobić?</h3><div class="pj-in">Wprowadź pytanie lub polecenie…<div class="b">${I.plus}<span class="s"></span></div></div></div>
      <div class="pj-files"><div class="pj-fh"><h2>Pliki</h2><span class="pj-add">${I.plus}Dodaj do wiedzy</span></div>
        <div class="pj-fd">Każdy czat w tym projekcie może odczytywać te pliki. Pliki, które załączasz w czacie, są wymienione pod tym czatem.</div>
        <div class="pj-know"><div class="pj-kh">Wiedza o projekcie <span class="tag">Czytaj w każdej rozmowie</span><span class="c kc">0</span></div>
          <div class="pj-empty">Brak plików – dodaj dokumenty sprawy.</div>
          ${FILES.map(f=>`<div class="pj-file k">${fi(f[0])}<span class="nm">${f[1]}</span><span class="m">${f[2]}</span>${I.trash}<i class="pj-prog"></i></div>`).join('')}</div>
        <div class="pj-zc"><div class="h">Z czatów <small>Załadowany podczas pracy w czacie</small></div>
          <div class="pj-file z">${fi('doc')}<span class="nm">Memo_Dekompilacja_klauzula_7.docx</span><span class="l">${CHAT}</span>${I.trash}</div></div></div></div>`;
  const pop=`<div class="pj-pop"><div class="pj-search">${I.find}Szukaj projektów<span class="c">3</span></div>
      <div class="pj-pi on"><span class="pj-av"></span><div><b>Ogólne</b><small>Czaty, które nie są w projekcie</small></div></div>
      <div class="pj-pl">PROJEKTY</div>
      <div class="pj-pi"><span class="pj-av p">${I.scale}</span><div><b>Odszkodowanie za wypadek drogowy</b><small>0 czatów · 0 plików</small></div></div>
      <div class="pj-pi"><span class="pj-av p">${I.scale}</span><div><b>Przegląd compliance 2026</b><small>0 czatów · 0 plików</small></div></div>
      <div class="pj-np" data-np>${I.plus}Nowy Projekt</div></div>`;
  const dlg=`<div class="pj-ov"></div><div class="pj-dlg"><h4>Nowy Projekt <span style="color:#6b6f76">${I.x}</span></h4>
      <label>Nazwa</label><div class="pj-fld" data-f="1"><span class="ph">np. Kontrola koncentracji przedsiębiorców</span><span class="tx"></span></div>
      <label>Opis (opcjonalnie)</label><div class="pj-fld" data-f="2"><span class="ph">np. Pozew o przywrócenie do pracy</span><span class="tx"></span></div>
      <div class="pj-df">${I.lock}<span>Tylko Ty możesz zobaczyć ten projekt.</span><span class="an">Anuluj</span><span class="go">Tworzenie projektu</span></div></div>`;
  const ptr=touch?'<div class="pj-tap"></div>':I.arrow;
  if(desk){
    root.innerHTML=`<div class="pj-stage" style="width:1440px;height:900px"><div class="pj-cam">
      <div class="pj-side"><div class="pj-mark">Beck-Noxtua <span style="color:#6b6f76">${I.side}</span></div>
        <div class="pj-space"><small>PRZESTRZEŃ</small>${sw}</div>
        <div class="pj-nav"><div class="pj-row">${I.plus}Nowy czat</div><div class="pj-row pj-pliki" style="display:none">${I.file}Pliki<span class="c pc">0</span></div></div>
        <div class="pj-lab">Ostatnie czaty</div>
        <div class="pj-recent"><div class="pj-chat r0">Roszczenia po wypadku drogowym</div><div class="pj-chat r0">Okres wypowiedzenia najmu mieszkania</div><div class="pj-chat rn" style="display:none">${CHAT}</div></div>
        <div class="pj-row">${I.hist}Cała historia czatu</div>
        <div class="pj-sp"></div><div class="pj-row">${I.skill}Skills</div>
        <div class="pj-acc">${I.user}<div>Jan Kowalski<small>Kancelaria</small></div></div></div>
      ${main}${pop}${dlg}${ptr}</div></div>`;
  } else {
    root.innerHTML=`${compact?`<div style="display:none">${sw}</div>`:`<div class="pj-top"><span class="pj-ico">${I.side}</span>${sw}<span class="pj-ico">${I.file}</span></div>`}${main}${pop}${dlg}${ptr}`;
  }
  host.appendChild(root);
  const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
  const stage=$('.pj-stage'), cam=$('.pj-cam'), layer=desk?cam:root, P=$('.pj-pop'), D=$('.pj-dlg'), OV=$('.pj-ov'), hello=$('.pj-hello'), files=$('.pj-files'), szarfa=$('.pj-szarfa'),
    swEl=$('[data-sw]'), np=$('[data-np]'), f1=$('[data-f="1"]'), f2=$('[data-f="2"]'), go=$('.pj-df .go'), add=$('.pj-add'), kc=$('.kc'), empty=$('.pj-empty'),
    kfiles=$$('.pj-file.k'), zfile=$('.pj-file.z'), zc=$('.pj-zc'), know=$('.pj-know'), pnt=$(touch?'.pj-tap':'.pj-arrow');
  if(stage){const fit=()=>stage.style.transform=`scale(${root.clientWidth/1440})`;new ResizeObserver(fit).observe(root);fit();}
  const size=()=>{const w=desk?1143:root.clientWidth; root.classList.toggle('is-narrow',w<420);
    root.style.setProperty('--hl',w<420?'20px':'26px'); root.style.setProperty('--h2',w<420?'26px':'34px'); root.style.setProperty('--fp',desk?'28px 140px':(w<420?'16px 14px':'22px 26px'));
    root.style.setProperty('--pw',w<420?'calc(100% - 24px)':'300px'); root.style.setProperty('--dw',w<420?'calc(100% - 24px)':(desk?'440px':'400px'));};
  new ResizeObserver(size).observe(root); size();
  const pos=(el,fx=.5,fy=.5)=>{const r=el.getBoundingClientRect(),q=layer.getBoundingClientRect(),k=q.width/layer.offsetWidth||1;return [(r.left-q.left+r.width*fx)/k,(r.top-q.top+r.height*fy)/k];};
  const lw=()=>desk?1440:root.clientWidth, lh=()=>desk?900:root.clientHeight;
  function placePop(){ // pod przełącznikiem przestrzeni (w kompakcie na środku kadru)
    if(compact){ gsap.set(P,{left:(lw()-P.offsetWidth)/2,top:Math.max(12,(lh()-P.offsetHeight)/2)}); return; }
    const [x,y]=pos(swEl,0,1); gsap.set(P,{left:Math.min(x,lw()-P.offsetWidth-12),top:y+6});
  }
  function camTo(tl,el,z,at){ if(!desk) return; tl.to(cam,{duration:M.climax,ease:M.cam,scale:z,
    x:()=>{const [cx]=pos(el);const s=gsap.getProperty(cam,'scale'),tx=gsap.getProperty(cam,'x');const raw=(cx*s+tx-tx)/s;return 720-cx*z;},
    y:()=>{const [,cy]=pos(el);return 450-cy*z;}},at); }
  function camOut(tl,at){ if(desk) tl.to(cam,{x:0,y:0,scale:1,duration:1,ease:'power2.inOut'},at); }
  function moveTo(tl,getT,at,dur=.6){ if(!touch) tl.to(pnt,{duration:dur,ease:'power3.inOut',x:()=>getT()[0]-4,y:()=>getT()[1]-3},at); }
  function press(tl,getT,el,at){
    if(touch) tl.call(()=>{const[x,y]=getT();gsap.set(pnt,{x,y});},null,at-.05).fromTo(pnt,{opacity:0,scale:.5},{opacity:1,scale:1,duration:.18},at-.05).to(pnt,{opacity:0,scale:1.5,duration:.45},at+.15);
    else tl.to(pnt,{scale:.82,duration:.09,transformOrigin:'5px 3px'},at).to(pnt,{scale:1,duration:.25},at+.09);
    if(el) tl.to(el,{scale:.96,duration:.09},at).to(el,{scale:1,duration:.25},at+.09);
  }
  let tl,loops=[],looped=false;
  const fades=[root.firstElementChild];
  function reset(){
    gsap.set([P,D,OV],{opacity:0,display:'none'}); gsap.set(hello,{opacity:1}); gsap.set(files,{opacity:0}); gsap.set(szarfa,{yPercent:0,opacity:1});
    swEl.querySelector('.n').textContent='Ogólna'; swEl.querySelector('.pj-av').className='pj-av'; swEl.querySelector('.pj-av').innerHTML='';
    $$('.pj-fld .tx').forEach(t=>t.textContent=''); $$('.pj-fld .ph').forEach(p=>p.style.display=''); $$('.pj-fld').forEach(f=>f.classList.remove('on')); go.classList.remove('on');
    $$('.pj-caret').forEach(c=>c.remove()); $$('.pj-pi').forEach(p=>p.classList.remove('hv'));
    gsap.set(kfiles,{display:'none'}); gsap.set(empty,{display:'block'}); kc.textContent='0'; gsap.set(zc,{opacity:0}); gsap.set($$('.pj-prog'),{width:0,opacity:1});
    $$('.pj-pliki').forEach(e=>e.style.display='none'); $$('.rn').forEach(e=>e.style.display='none'); $$('.r0').forEach(e=>e.style.display=''); const lab=$('.pj-lab'); if(lab) lab.textContent='Ostatnie czaty';
    if(cam) gsap.set(cam,{x:0,y:0,scale:1}); gsap.set(pnt,{opacity:0,scale:1,x:lw()*.75,y:lh()*.7});
  }
  function typeInto(tl,fld,text,t){ const tx=fld.querySelector('.tx'), ph=fld.querySelector('.ph');
    tl.call(()=>{ph.style.display='none';fld.classList.add('on');const c=document.createElement('span');c.className='pj-caret';fld.appendChild(c);},null,t);
    typing(text).forEach((d,i)=>{t+=d;tl.call(()=>tx.textContent=text.slice(0,i+1),null,t);});
    tl.call(()=>{fld.classList.remove('on');fld.querySelector('.pj-caret')&&fld.querySelector('.pj-caret').remove();},null,t+.25);
    return t; }
  function build(){
    tl&&tl.kill(); loops.forEach(l=>l.kill()); loops=[]; reset();
    tl=gsap.timeline({delay:.3});
    if(looped) tl.fromTo(fades,{opacity:0},{opacity:1,duration:.5},-.3); else gsap.set(fades,{opacity:1});
    // 1. lista projektów
    let t=.4;
    if(!touch) tl.to(pnt,{opacity:1,duration:.25},t);
    if(!compact){ moveTo(tl,()=>pos(swEl,.5,.5),t,.7); press(tl,()=>pos(swEl,.5,.5),swEl,t+.8); t+=.9; }
    tl.call(()=>{gsap.set(P,{display:'block'});placePop();},null,t).fromTo(P,{opacity:0,scale:.97,y:-6},{opacity:1,scale:1,y:0,duration:.45,ease:'expo.out'},t)
      .fromTo(P.children,{opacity:0,y:4},{opacity:1,y:0,duration:.35,stagger:.04,ease:'expo.out'},t+.05);
    const pis=$$('.pj-pi');
    moveTo(tl,()=>pos(pis[1],.4,.5),t+.6,.5); if(!touch) tl.call(()=>pis[1].classList.add('hv'),null,t+1.05);
    moveTo(tl,()=>pos(np,.3,.5),t+1.3,.5); if(!touch) tl.call(()=>{pis[1].classList.remove('hv');np.style.background='#f4f4f5';},null,t+1.7);
    press(tl,()=>pos(np,.3,.5),np,t+1.95);
    // 2. okno „Nowy Projekt”
    t+=2.2;
    tl.to(P,{opacity:0,y:-6,duration:.25},t).set(P,{display:'none'},t+.25).call(()=>np.style.background='',null,t+.25)
      .set([OV,D],{display:'block'},t+.1).to(OV,{opacity:1,duration:.35},t+.1)
      .fromTo(D,{opacity:0,xPercent:-50,yPercent:-46,scale:.97},{opacity:1,xPercent:-50,yPercent:-50,scale:1,duration:.5,ease:'expo.out'},t+.15);
    camOut(tl,t);
    moveTo(tl,()=>pos(f1,.3,.5),t+.5,.5); press(tl,()=>pos(f1,.3,.5),null,t+1.0);
    t=typeInto(tl,f1,NAME,t+1.1);
    tl.call(()=>go.classList.add('on'),null,t);
    moveTo(tl,()=>pos(f2,.3,.5),t+.2,.45); press(tl,()=>pos(f2,.3,.5),null,t+.65);
    t=typeInto(tl,f2,DESC,t+.75);
    moveTo(tl,()=>pos(go),t+.25,.5); press(tl,()=>pos(go),go,t+.8);
    // 3. pliki projektu
    t+=1.05;
    tl.to(D,{opacity:0,scale:.97,duration:.3},t).to(OV,{opacity:0,duration:.3},t).set([D,OV],{display:'none'},t+.3);
    camOut(tl,t);
    tl.call(()=>{swEl.querySelector('.n').textContent=NAME;const a=swEl.querySelector('.pj-av');a.className='pj-av p';a.innerHTML=I.scale;
        $$('.pj-pliki').forEach(e=>e.style.display='');$$('.r0').forEach(e=>e.style.display='none');const lab=$('.pj-lab');if(lab)lab.textContent='Ostatnio w tym projekcie';},null,t+.2)
      .fromTo(swEl,{backgroundColor:'#efeaf3'},{backgroundColor:'#fff',duration:.8},t+.2)
      .to(hello,{opacity:0,duration:.3},t+.2).to(szarfa,{yPercent:-100,opacity:0,duration:.45,ease:M.in},t+.2).to(files,{opacity:1,duration:.5},t+.4)
      .fromTo(files.children,{opacity:0,y:8},{opacity:1,y:0,duration:.5,stagger:.08,ease:'expo.out'},t+.4);
    moveTo(tl,()=>pos(add),t+.9,.6); press(tl,()=>pos(add),add,t+1.6);
    if(desk) camTo(tl,know,1.3,t+1.7);
    let tf=t+1.9;
    tl.set(empty,{display:'none'},tf);
    kfiles.forEach((f,i)=>{ const pr=f.querySelector('.pj-prog');
      tl.set(f,{display:'flex'},tf).fromTo(f,{opacity:0,height:0,paddingTop:0,paddingBottom:0},{opacity:1,height:'auto',paddingTop:9,paddingBottom:9,duration:.4,ease:'expo.out',clearProps:'height'},tf)
        .fromTo(pr,{width:'0%'},{width:'100%',duration:.55,ease:'power1.inOut'},tf+.15).to(pr,{opacity:0,duration:.2},tf+.75)
        .call(()=>{kc.textContent=String(i+1);$$('.pc').forEach(c=>c.textContent=String(i+1));},null,tf+.75);
      tf+=.75; });
    if(!touch) tl.to(pnt,{opacity:0,duration:.3},tf);
    // 4. czat w projekcie i plik z czatu
    camOut(tl,tf+.3);
    tl.call(()=>$$('.rn').forEach(e=>{e.style.display='';gsap.fromTo(e,{opacity:0,x:-8},{opacity:1,x:0,duration:.5,ease:'expo.out'});}),null,tf+.5)
      .to(zc,{opacity:1,duration:.5},tf+.8).fromTo(zfile,{opacity:0,y:6},{opacity:1,y:0,duration:.5,ease:'expo.out'},tf+.9)
      .call(()=>$$('.pc').forEach(c=>c.textContent='4'),null,tf+.9);
    if(o.loop){const tE=tf+5;tl.to(fades,{opacity:0,duration:.5},tE).call(()=>{looped=true;build();},null,tE+.55);}
  }
  let vis=true;
  if(o.loop) new IntersectionObserver(es=>es.forEach(e=>{if(!tl||tl.progress()===1)return; if(!e.isIntersecting&&vis){vis=false;tl.pause();} else if(e.isIntersecting&&!vis){vis=true;tl.resume();}}),{threshold:.25}).observe(root);
  return {root,play(){looped=false;build();},first(){looped=false;build();tl.pause(0);},
    final(){looped=false;const lp=o.loop;o.loop=false;build();o.loop=lp;tl.progress(1).pause();},stop(){tl&&tl.pause();},get timeline(){return tl;}};
}
window.NxProjects={create};
})();
