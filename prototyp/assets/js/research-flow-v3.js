/* v3: rytm „szybko – wolno – stop”, wspólne tokeny ruchu (M), karta dopytań przesuwa się w bok, przypisy prowadzą kolejno do źródła, lżejsze etykiety. */
/* v2 (NextGen 14.12: szarfa i sygnet Becka w panelu czatu). Responsywna animacja czatu Research (pytanie → dopytanie → odpowiedź).
   Układ płynny: elementy dopasowują się do szerokości ramki, bez skalowania całego ekranu.
   Użycie: const a = ResearchFlow.create(host, { questions: 1|2, pointer: 'mouse'|'touch', onSource }); a.play(); a.final(); a.stop();
   Wymaga gsap.min.js. */
(function(){
// wspólne tokeny ruchu – te same we wszystkich animacjach
const M = { out:'expo.out', io:'power3.inOut', in:'power2.in', fast:.25, mid:.45, slow:.8, climax:1.0, shift:8, step:.7 };
const CSS = `
.rf{--ink:#1c2024;--muted:#6b6f76;--faint:#9a9da3;--line:#e6e6e9;--soft:#f4f4f5;--btn:#1d0f1f;--btn-off:#8f8590;
  position:absolute;inset:0;overflow:hidden;background:#fff;color:var(--ink);text-align:left;font-family:"DM Sans",system-ui,sans-serif;font-size:14px;line-height:20px;
  display:flex;flex-direction:column;-webkit-font-smoothing:antialiased}
.rf *{box-sizing:border-box}
.rf-sygnet{z-index:0;position:absolute;right:1px;bottom:1px;width:39%;max-width:330px;aspect-ratio:330/332;pointer-events:none}
.rf-szarfa{position:absolute;left:15px;top:0;width:14px;height:52px;background:#c7000a;border-radius:0 0 3px 3px;z-index:4}
.rf.is-narrow .rf-szarfa{left:10px;width:10px;height:38px}
.rf svg{display:block;flex:none}
.rf-view{z-index:1;position:relative;flex:1;overflow:hidden;
  -webkit-mask-image:linear-gradient(transparent 0,#000 18px,#000 calc(100% - 14px),transparent);mask-image:linear-gradient(transparent 0,#000 18px,#000 calc(100% - 14px),transparent)}
.rf-list{position:absolute;left:0;right:0;top:0;padding:16px var(--pad) 8px;display:flex;flex-direction:column;gap:12px;will-change:transform}
.rf-hello{position:absolute;inset:0;display:grid;place-items:center;text-align:center;font-family:"Playfair Display",Georgia,serif;font-size:var(--hello);line-height:1.2;color:var(--ink);padding:0 var(--pad)}
.rf-item{overflow:hidden}
.rf-bubble{margin-left:auto;max-width:88%;padding:10px 14px;background:var(--soft);border-radius:12px}
.rf-think{display:flex;flex-direction:column;gap:6px;color:var(--muted)}
.rf-think .h{display:flex;align-items:center;gap:8px}
.rf-shim{background:linear-gradient(90deg,var(--muted) 0 40%,#d4d5d8 50%,var(--muted) 60% 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent}
.rf-steps{margin-left:6px;padding-left:14px;border-left:1px solid var(--line);font-size:13px;line-height:20px;display:flex;flex-direction:column}
.rf-steps div{display:flex;gap:6px;align-items:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rf-dock{flex:none;padding:0 var(--pad)}
.rf-dock .rf-item{padding:0 0 2px}
.rf-used{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:500;margin-top:2px}
.rf-other .rf-num{background:var(--soft);color:var(--muted)}
.rf-card{border:1px solid var(--line);border-radius:14px;box-shadow:0 12px 32px -14px rgba(20,10,21,.22);padding:12px 14px;background:#fff}
.rf-card h4{margin:0 0 6px;font-size:14px;line-height:20px;font-weight:500;display:flex;justify-content:space-between;gap:12px}
.rf-card h4 span{font-weight:300;font-size:12px;color:var(--muted);white-space:nowrap}
.rf-opt{display:flex;gap:12px;align-items:flex-start;padding:7px 8px;margin:0 -8px;border-radius:10px;position:relative}
.rf-opt+.rf-opt::before{content:"";position:absolute;left:44px;right:8px;top:0;border-top:1px solid var(--line)}
.rf-num{flex:none;width:24px;height:24px;border-radius:7px;background:var(--soft);display:grid;place-items:center;font-size:13px;color:var(--muted);margin-top:1px}
.rf-opt b{display:block;font-weight:400}
.rf-opt small{display:block;font-size:12px;line-height:17px;color:var(--muted)}
.rf.is-narrow .rf-opt small{display:none}
.rf.is-narrow .rf-opt{padding:6px 8px}
.rf-opt.is-hover{background:var(--soft)}
.rf-opt.is-sel .rf-num{background:var(--btn);color:#fff}
.rf-foot{display:flex;justify-content:flex-end;align-items:center;gap:16px;margin-top:6px;font-weight:500;color:var(--muted)}
.rf-go{padding:6px 12px;border-radius:8px;background:var(--btn-off);color:#fff;transition:background .25s}
.rf-go.is-on{background:var(--btn)}
.rf-chips{background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px 12px;display:grid;grid-template-columns:auto 1fr;gap:6px 12px;align-items:center;font-weight:500}
.rf-tag{font-size:12px;line-height:18px;font-weight:400;color:var(--muted);padding:1px 7px;border-radius:6px;background:#f8f8f9;justify-self:start;white-space:nowrap}
.rf-ans p{margin:0 0 10px;font-size:var(--ans);line-height:1.55}
.rf-ans b{font-weight:600}
.rf-fn{display:inline-block;font-size:11px;font-weight:400;color:var(--muted);line-height:16px;padding:0 5px;border-radius:5px;background:#f8f8f9;vertical-align:1px}
.rf-src{background:#fff;display:flex;gap:10px;align-items:flex-start;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:13px;line-height:18px}
.rf-src small{display:block;color:var(--muted);font-size:12px;margin-bottom:2px}
.rf-src .n{display:flex;gap:4px;margin-top:6px}
.rf-src .n span{font-size:11px;line-height:16px;min-width:16px;text-align:center;border-radius:4px;background:#f8f8f9;color:var(--muted)}
.rf-input{position:relative;z-index:1;flex:none;margin:6px var(--pad) var(--pad);border:1px solid var(--line);border-radius:14px;background:#fff;box-shadow:0 10px 28px -14px rgba(20,10,21,.2);padding:10px 12px 8px}
.rf-q{min-height:20px;white-space:pre-wrap;word-break:break-word}
.rf-ph{color:var(--faint)}
.rf-caret{display:inline-block;width:1.5px;height:16px;background:var(--ink);vertical-align:-3px;margin-left:1px}
.rf-bar{display:flex;align-items:center;gap:14px;margin-top:8px;color:var(--muted)}
.rf-bar .pl{display:flex;align-items:center;gap:6px;color:var(--ink);font-size:13px}
.rf-flag{width:11px;height:11px;border-radius:50%;background:linear-gradient(#f3f3f3 50%,#dc143c 50%);box-shadow:inset 0 0 0 .5px rgba(0,0,0,.15)}
.rf-mic{margin-left:auto}
.rf-send{width:30px;height:30px;border-radius:8px;background:var(--btn);display:grid;place-items:center;color:#fff;position:relative}
.rf-send .stop{position:absolute;inset:0;display:grid;place-items:center;opacity:0}
.rf-arrow{position:absolute;left:0;top:0;width:20px;height:20px;pointer-events:none;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35));opacity:0;z-index:5}
.rf-tap{position:absolute;left:0;top:0;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:rgba(29,15,31,.18);border:2px solid rgba(29,15,31,.35);pointer-events:none;opacity:0;z-index:5}
`;
let cssDone = false;
const ico = {
  plus:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  chev:'<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#9a9da3" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
  mic:'<svg class="rf-mic" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  up:'<svg class="up" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
  stop:'<span class="stop"><svg width="9" height="9" viewBox="0 0 10 10"><rect width="10" height="10" rx="2" fill="#fff"/></svg></span>',
  spin:'<svg class="spin" width="13" height="13" viewBox="0 0 24 24" fill="currentColor">' + [...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return `<circle cx="${(12+8*Math.sin(a)).toFixed(2)}" cy="${(12-8*Math.cos(a)).toFixed(2)}" r="2" opacity="${(i+1)/8}"/>`}).join('') + '</svg>',
  doc:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/></svg>',
  cal:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
  find:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg>',
  pen:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  link:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6b6f76" stroke-width="1.6" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  arrow:'<svg class="rf-arrow" viewBox="0 0 24 24"><path d="M5 2.5v17.2l4.3-4.1 2.9 6.6 2.7-1.2-2.8-6.5H18L5 2.5Z" fill="#111" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>'
};

const Q = 'Jaki okres wypowiedzenia obowiązuje przy umowie najmu lokalu mieszkalnego zawartej na czas nieoznaczony w 2019 r.?';
const QUESTIONS = {
  one: [{ title:'Kto wypowiada umowę i z jakiego powodu?', pick:1, opts:[
      ['Najemca — zwykłe wypowiedzenie','Najemca chce zakończyć najem bez powoływania się na naruszenia.'],
      ['Wynajmujący — zaległości lub naruszenia','Najemca zalega z czynszem, narusza umowę lub podnajmuje lokal bez zgody.'],
      ['Wynajmujący — zamieszkanie właściciela','Właściciel lub jego rodzina chce zamieszkać w lokalu.']] }],
  two: [{ title:'Kto zamierza wypowiedzieć umowę i z jakiego powodu?', pick:1, opts:[
      ['Najemca — zwykłe wypowiedzenie','Najemca chce zakończyć najem bez powoływania się na szczególne naruszenia.'],
      ['Wynajmujący','Wskaż w odpowiedzi powód wypowiedzenia, np. zaległości lub zamiar zamieszkania w lokalu.'],
      ['Najemca — wady lokalu','Najemca chce zakończyć najem z powodu wad lub zagrożenia zdrowia.']] },
    { title:'Z jakiego powodu wynajmujący chce wypowiedzieć umowę?', pick:0, opts:[
      ['Zaległości lub naruszenia','Zaległości, naruszenia umowy lub podnajem bez zgody oraz dotychczasowe upomnienia.'],
      ['Zamieszkanie właściciela lub rodziny','Kto ma zamieszkać w lokalu i czy najemca ma inne mieszkanie.'],
      ['Inny powód lub bez powodu','Np. sprzedaż albo remont lub zwykłe zakończenie najmu.']] }]
};
const CHIPS = { one:[['Wypowiedzenie','Wynajmujący — zaległości lub naruszenia']],
                two:[['Wypowiedzenie','Wynajmujący'],['Przyczyna','Zaległości lub naruszenia']] };

function typingDelays(text, speed){
  let seed = 7; const r = () => (seed = (seed*9301+49297)%233280)/233280;
  return [...text].map((ch,i) => {
    let d = (0.014 + r()*0.013) * speed;
    if (ch === ' ') d += (0.03 + r()*0.03) * speed;
    if (r() < 0.04) d += 0.1;
    if (text.slice(i,i+4) === '2019') d += 0.3;
    return d;
  });
}

function create(host, opts = {}){
  if (!cssDone){ const s=document.createElement('style'); s.textContent=CSS; document.head.appendChild(s); cssDone=true; }
  const variant = opts.questions === 2 ? 'two' : 'one';
  const touch = opts.pointer === 'touch';
  const root = document.createElement('div'); root.className = 'rf'; root.setAttribute('aria-hidden','true');
  const qs = QUESTIONS[variant];
  root.innerHTML = (opts.chrome === false ? '' : `<img class="rf-sygnet" src="${opts.base||''}assets/img/nextgen/research-anim-v2/sygnet.webp" alt=""><span class="rf-szarfa"></span>`) + `
    <div class="rf-view"><div class="rf-hello">Witaj, Jan Kowalski<br>co mogę dla Ciebie zrobić?</div><div class="rf-list"></div></div>
    <div class="rf-dock"></div>
    <div class="rf-input">
      <div class="rf-q"><span class="rf-ph">Wprowadź pytanie lub polecenie…</span><span class="rf-typed"></span><span class="rf-caret"></span></div>
      <div class="rf-bar">${ico.plus}<span class="pl"><span class="rf-flag"></span>Polska ${ico.chev}</span>${ico.mic}<span class="rf-send">${ico.up}${ico.stop}</span></div>
    </div>
    ${touch ? '<div class="rf-tap"></div>' : ico.arrow}`;
  host.appendChild(root);
  const $ = s => root.querySelector(s);
  const szarfa = $('.rf-szarfa'), view = $('.rf-view'), list = $('.rf-list'), dock = $('.rf-dock'), hello = $('.rf-hello'), typed = $('.rf-typed'), ph = $('.rf-ph'),
        caret = $('.rf-caret'), send = $('.rf-send'), ptr = $(touch ? '.rf-tap' : '.rf-arrow');

  // rozmiary zależne od szerokości ramki
  const size = () => { const w = root.clientWidth;
    root.style.setProperty('--pad', w < 400 ? '12px' : '16px');
    root.style.setProperty('--hello', w < 400 ? '20px' : '24px');
    root.style.setProperty('--ans', w < 400 ? '13.5px' : '14px'); root.classList.toggle('is-narrow', w < 400); };
  new ResizeObserver(size).observe(root); size();

  // lista „podąża” za najnowszą treścią – jak przewijanie czatu
  let follow = 0, followOn = true;
  const tick = () => { const target = Math.min(0, view.clientHeight - list.scrollHeight);
    follow += (target - follow) * 0.14; list.style.transform = `translateY(${follow.toFixed(1)}px)`; };

  function item(html, parent=list){ const d=document.createElement('div'); d.className='rf-item'; d.innerHTML=html; d.style.display='none'; parent.appendChild(d); return d; }
  function buildList(){
    list.innerHTML = ''; dock.innerHTML = '';
    const els = {};
    els.bubble = item(`<div class="rf-bubble">${Q}</div>`);
    els.think = item(`<div class="rf-think"><div class="h">${ico.spin}<span class="rf-shim lab">Myślę…</span></div><div class="rf-steps"><div>${ico.doc}Załadowana umiejętność: „research-methodology”</div><div>${ico.cal}Obecna data: 2026-12-01</div></div></div>`);
    els.cards = qs.map((q,i) => item(`<div class="rf-card"><h4>${q.title}${qs.length>1?`<span>${i+1}/${qs.length}</span>`:''}</h4>${
      q.opts.map((o,j)=>`<div class="rf-opt" data-j="${j}"><span class="rf-num">${j+1}</span><span><b>${o[0]}</b><small>${o[1]}</small></span></div>`).join('')
      }<div class="rf-opt rf-other"><span class="rf-num">${ico.pen}</span><span><b>Coś innego…</b></span></div><div class="rf-foot"><span>Pomiń</span><span class="rf-go">${i<qs.length-1?'Dalej':'Wyślij'}</span></div></div>`, dock));
    els.chips = item(`<div class="rf-chips">${CHIPS[variant].map(c=>`<span class="rf-tag">${c[0]}</span><span>${c[1]}</span>`).join('')}</div>`);
    els.search = item(`<div class="rf-think"><div class="h">${ico.spin}<span class="rf-shim lab">Szukam…</span></div><div class="rf-steps"><div>${ico.find}Wyszukano „art. 11 o ochronie praw lokatorów”</div><div>${ico.doc}Odczytano: ustawa o ochronie praw lokatorów</div></div></div>`);
    els.ans = item(`<div class="rf-ans">
      <p><b>Przy zaległościach lub naruszeniach po stronie najemcy termin wypowiedzenia wynosi co najmniej miesiąc, ze skutkiem na koniec miesiąca kalendarzowego.</b> Podstawą jest art. 11 ust. 2 ustawy o ochronie praw lokatorów; zawarcie umowy w 2019 r. nie zmienia terminu. <span class="rf-fn">1</span></p>
      <p>Przy zaległościach w płatnościach wynajmujący musi najpierw pisemnie uprzedzić najemcę i wyznaczyć dodatkowy miesięczny termin na zapłatę. <span class="rf-fn">2</span></p>
      <p>Wypowiedzenie musi być pisemne i wskazywać przyczynę. <span class="rf-fn">3</span></p><div class="rf-used">wykorzystano 1 źródło ${ico.chev}</div></div>`);
    els.src = opts.inlineSource === false ? null : item(`<div class="rf-src">${ico.link}<div><small>Źródła prawne · 1</small>Ustawa o ochronie praw lokatorów, mieszkaniowym zasobie gminy i o zmianie Kodeksu cywilnego, art. 11<div class="n"><span>1</span><span>2</span><span>3</span></div></div></div>`);
    return els;
  }

  // wejście elementu: rozwinięcie wysokości (lista płynnie „przewija się”) i pojawienie
  function enter(tl, el, at, dur=.6){
    tl.set(el, { display:'block' }, at)
      .fromTo(el, { height:0, opacity:0, y:10 }, { height:'auto', opacity:1, y:0, duration:dur, ease:'expo.out', clearProps:'height' }, at);
  }
  function leave(tl, el, at, dur=.4){
    tl.to(el, { height:0, opacity:0, marginTop:-12, duration:dur, ease:'power2.inOut' }, at).set(el, { display:'none', clearProps:'marginTop' }, at+dur);
  }
  // położenie elementu w ramce (do wskaźnika)
  const pos = (el, fx=.5, fy=.5) => { const r=el.getBoundingClientRect(), o=root.getBoundingClientRect(); return [r.left-o.left + r.width*fx, r.top-o.top + r.height*fy]; };
  function moveTo(tl, getTarget, at, dur=.7){
    if (touch) return;
    tl.to(ptr, { duration:dur, ease:'power3.inOut', x:()=>getTarget()[0]-4, y:()=>getTarget()[1]-3 }, at);
  }
  function press(tl, getTarget, el, at){
    if (touch){
      tl.call(()=>{ const [x,y]=getTarget(); gsap.set(ptr,{x,y}); }, null, at-.05)
        .fromTo(ptr, { opacity:0, scale:.5 }, { opacity:1, scale:1, duration:.18, ease:'power2.out' }, at-.05)
        .to(ptr, { opacity:0, scale:1.5, duration:.45, ease:'power2.out' }, at+.15);
    } else {
      tl.to(ptr, { scale:.82, duration:.09, ease:'power2.out', transformOrigin:'5px 3px' }, at)
        .to(ptr, { scale:1, duration:.25, ease:'power2.out' }, at+.09);
    }
    tl.to(el, { scale:.96, duration:.09, ease:'power2.out' }, at).to(el, { scale:1, duration:.25, ease:'power2.out' }, at+.09);
  }

  let tl, loops = [], ticker = null, looped = false;
  const fadeEls = [view, $('.rf-input')];
  // gra tylko, gdy ramka jest widoczna; po powrocie wznawia od miejsca zatrzymania
  let visible = true, held = [];
  if (opts.loop) new IntersectionObserver(es => es.forEach(e => {
    if (!tl || tl.progress() === 1) return;
    if (!e.isIntersecting && visible){ visible=false; tl.pause(); held = loops.filter(l=>!l.paused()); held.forEach(l=>l.pause()); }
    else if (e.isIntersecting && !visible){ visible=true; tl.resume(); held.forEach(l=>l.resume()); held=[]; }
  }), { threshold:.25 }).observe(root);
  function stopAll(){ tl && tl.kill(); loops.forEach(l=>l.kill()); loops=[]; if (ticker){ gsap.ticker.remove(ticker); ticker=null; } }
  function build(){
    stopAll();
    const els = buildList();
    opts.onReset && opts.onReset();
    follow = 0; list.style.transform = '';
    typed.textContent = ''; ph.style.display = ''; gsap.set([hello, ph], { opacity:1 }); gsap.set(caret, { opacity:1, display:'inline-block' });
    gsap.set(send, { backgroundColor:'#1d0f1f' }); gsap.set(send.querySelector('.up'), { opacity:1 }); gsap.set(send.querySelector('.stop'), { opacity:0 });
    gsap.set(ptr, { opacity:0, scale:1, x: root.clientWidth*.82, y: root.clientHeight*.9 });
    if (szarfa) gsap.set(szarfa, { y:0, opacity:1 });
    const blink = gsap.to(caret, { opacity:0, duration:.5, repeat:-1, yoyo:true, ease:'steps(1)' });
    const spins = gsap.to(root.querySelectorAll('.spin'), { rotation:360, duration:1, repeat:-1, ease:'none', transformOrigin:'50% 50%' });
    const shims = gsap.fromTo(root.querySelectorAll('.rf-shim'), { backgroundPosition:'100% 0' }, { backgroundPosition:'-150% 0', duration:1.6, repeat:-1, ease:'none' });
    loops.push(blink, spins, shims);
    ticker = tick; gsap.ticker.add(ticker);

    tl = gsap.timeline({ delay:.3 });
    if (looped) tl.fromTo(fadeEls, { opacity:0 }, { opacity:1, duration:.5, ease:'power2.out' }, -.3);
    else gsap.set(fadeEls, { opacity:1 });
    // 1. pisanie
    let t = .5;
    tl.call(()=>{ blink.pause(); gsap.set(caret,{opacity:1}); ph.style.display='none'; }, null, t);
    typingDelays(Q, .6).forEach((d,i)=>{ t+=d; tl.call(()=>typed.textContent=Q.slice(0,i+1), null, t); });
    tl.call(()=>blink.restart(), null, t+.05);
    // 2. wysłanie
    if (!touch) tl.to(ptr, { opacity:1, duration:.25 }, t+.15);
    moveTo(tl, ()=>pos(send), t+.15, .7);
    const tSend = t + .9;
    press(tl, ()=>pos(send), send, tSend);
    tl.call(()=>{ blink.pause(); gsap.set(caret,{display:'none'}); }, null, tSend)
      .to(typed, { opacity:0, duration:.2 }, tSend+.1)
      .call(()=>{ typed.textContent=''; gsap.set(typed,{opacity:1}); ph.style.display=''; }, null, tSend+.3)
      .fromTo(ph, { opacity:0 }, { opacity:1, duration:.3 }, tSend+.3)
      .to(hello, { opacity:0, y:-10, duration:.35, ease:'power2.in' }, tSend+.05)
      .call(()=>opts.onSend && opts.onSend(), null, tSend+.05)
      .to(szarfa||{}, { y:-60, opacity:0, duration:.35, ease:M.in }, tSend+.05)
      .to(send.querySelector('.up'), { opacity:0, duration:.2 }, tSend+.2).to(send.querySelector('.stop'), { opacity:1, duration:.2 }, tSend+.2);
    if (!touch) tl.to(ptr, { opacity:0, duration:.3 }, tSend+.4);
    enter(tl, els.bubble, tSend+.25, .7);
    // 3. myśli
    const tThink = tSend + .6;
    enter(tl, els.think, tThink, .5);
    tl.fromTo(els.think.querySelectorAll('.rf-steps > div'), { opacity:0, y:6 }, { opacity:1, y:0, duration:M.mid, ease:M.out, stagger:.22 }, tThink+.25);
    // 4. dopytania
    let tc = tThink + .85;
    leave(tl, els.think, tc-.15, .35);
    tl.to(send, { backgroundColor:'#8f8590', duration:.3 }, tc).to(send.querySelector('.stop'), { opacity:0, duration:.2 }, tc).to(send.querySelector('.up'), { opacity:1, duration:.2 }, tc)
      .to(ph, { opacity:0, duration:.2 }, tc).call(()=>ph.textContent='Proszę odpowiedzieć na powyższe pytanie, aby kontynuować.', null, tc+.2).to(ph, { opacity:1, duration:.3 }, tc+.2);
    els.cards.forEach((card, i) => {
      const q = qs[i], opt = card.querySelectorAll('.rf-opt')[q.pick], go = card.querySelector('.rf-go');
      if (i === 0){ tl.set(card,{display:'block'},tc).fromTo(card,{height:0,opacity:0,y:24,scale:.97},{height:'auto',opacity:1,y:0,scale:1,duration:.7,ease:'expo.out',clearProps:'height',transformOrigin:'50% 100%'},tc); }
      else { const prev = els.cards[i-1]; tl.to(prev, { x:-24, opacity:0, duration:M.fast, ease:M.in }, tc-.1).set(prev, { display:'none', x:0 }, tc+.15).set(card, { display:'block' }, tc+.15).fromTo(card, { x:24, opacity:0 }, { x:0, opacity:1, duration:M.mid, ease:M.out, immediateRender:false }, tc+.15); }
      if (i === 0) tl.fromTo(card.querySelectorAll('h4, .rf-opt, .rf-foot'), { opacity:0, y:6 }, { opacity:1, y:0, duration:M.mid, ease:M.out, stagger:.06 }, tc+.15);
      const tp = tc + .85;
      if (!touch) tl.set(ptr, { x:()=>pos(card,.8,1.1)[0], y:()=>pos(card,.8,1.1)[1] }, tp-.35).to(ptr, { opacity:1, duration:.25 }, tp-.35);
      moveTo(tl, ()=>pos(opt,.25,.5), tp-.3, .65);
      if (!touch) tl.call(()=>opt.classList.add('is-hover'), null, tp+.3);
      press(tl, ()=>pos(opt,.25,.5), opt, tp+.5);
      tl.call(()=>{ opt.classList.add('is-sel'); go.classList.add('is-on'); }, null, tp+.55);
      moveTo(tl, ()=>pos(go), tp+.7, .45);
      tl.call(()=>opt.classList.remove('is-hover'), null, tp+.85);
      press(tl, ()=>pos(go), go, tp+1.2);
      tc = tp + 1.4;
    });
    // 5. podsumowanie i szukanie
    const tS = tc;
    if (!touch) tl.to(ptr, { opacity:0, duration:.3 }, tS);
    leave(tl, els.cards[els.cards.length-1], tS, .4);
    tl.to(ph, { opacity:0, duration:.2 }, tS).call(()=>ph.textContent='Wprowadź pytanie lub polecenie…', null, tS+.2).to(ph, { opacity:1, duration:.3 }, tS+.2)
      .to(send, { backgroundColor:'#1d0f1f', duration:.3 }, tS+.1).to(send.querySelector('.up'), { opacity:0, duration:.2 }, tS+.1).to(send.querySelector('.stop'), { opacity:1, duration:.2 }, tS+.1);
    enter(tl, els.chips, tS+.3, .6);
    enter(tl, els.search, tS+.55, .5);
    tl.fromTo(els.search.querySelectorAll('.rf-steps > div'), { opacity:0, y:6 }, { opacity:1, y:0, duration:M.mid, ease:M.out, stagger:.2 }, tS+.75);
    // 6. odpowiedź
    const tR = tS + 1.15;
    tl.call(()=>{ const l=els.search.querySelector('.lab'); l.textContent='Szukano 1, odczytano 1, użyto 3 tool'; l.classList.remove('rf-shim'); l.style.color='var(--muted)'; }, null, tR)
      .to(els.search.querySelector('.rf-steps'), { height:0, opacity:0, duration:.35, ease:'power2.inOut' }, tR)
      .to(els.search.querySelector('.spin'), { opacity:0, width:0, marginRight:-8, duration:.3 }, tR);
    enter(tl, els.ans, tR+.25, M.climax);
    const ps = [...els.ans.querySelectorAll('p')], fns = ps.map(p=>p.querySelector('.rf-fn'));
    const ns = els.src ? [...els.src.querySelectorAll('.n span')] : [];
    tl.set(ps, { opacity:0 }, tR).set(ns, { opacity:0, scale:.6 }, tR);
    let tLast = tR;
    ps.forEach((p, i) => {
      const tp = tR + .3 + i*M.step, tf = tp + .45;
      tl.fromTo(p, { opacity:0, y:M.shift }, { opacity:1, y:0, duration:M.slow, ease:M.out, immediateRender:false }, tp)
        .call(()=>{ opts.onFootnote && opts.onFootnote(i); }, null, tf);
      if (i === 0 && els.src) enter(tl, els.src, tf - .1, M.slow);
      if (i === 0) tl.call(()=>opts.onSource && opts.onSource(), null, tf - .45);
      if (ns[i]) tl.to(ns[i], { opacity:1, scale:1, duration:M.mid, ease:'back.out(2)' }, tf + .05);
      tLast = tf + M.step + .2;
    });
    tl.to(send.querySelector('.stop'), { opacity:0, duration:.2 }, tR+1.0).to(send.querySelector('.up'), { opacity:1, duration:.2 }, tR+1.0);
    tl.call(()=>{ loops.forEach(l=>l.pause()); }, null, tLast);
    // pętla: ok. 4 s na odpowiedź, wygaszenie i start od ekranu powitalnego
    if (opts.loop){
      const tEnd = tLast + 4;
      tl.to(fadeEls, { opacity:0, duration:.5, ease:'power2.in' }, tEnd)
        .call(()=>{ looped = true; build(); }, null, tEnd + .55);
    }
  }

  return {
    root,
    play(){ looped = false; build(); },
    final(){ looped = false; build(); gsap.set(fadeEls,{opacity:1}); tl.progress(1).pause(); if (szarfa) gsap.set(szarfa,{opacity:0}); opts.onSend && opts.onSend(true); loops.forEach(l=>l.pause()); follow = Math.min(0, view.clientHeight - list.scrollHeight); list.style.transform=`translateY(${follow}px)`; opts.onSource && opts.onSource(true); },
    first(){ looped = false; build(); tl.pause(0); loops.forEach(l=>l.pause()); },
    stop(){ tl && tl.pause(); loops.forEach(l=>l.pause()); },
    get timeline(){ return tl; }
  };
}
window.ResearchFlow = { create };
})();
