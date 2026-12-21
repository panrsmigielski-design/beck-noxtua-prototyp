/* v3: jedno wolne zbliżenie kamery – na odpowiedź (kulminacja), rytm „szybko – wolno – stop”, wspólne tokeny ruchu (M). */
/* Animacja zakładki Research (sekcja „Od pytania do gotowego dokumentu”).
   Tło (menu, panele) to zrzuty ekranów; kolumna czatu, karta dopytań, pole pytania i strzałka – HTML.
   Wymaga gsap.min.js. API: ResearchAnim.mount(host), .play(), .stop(), .final(). */
(function(){
const CSS = '.ra{--ink:#1c2024;--muted:#70737a;--faint:#9a9da3;--line:#e6e6e9;--soft:#f4f4f5;--btn:#1d0f1f;--btn-off:#8f8590}\n.ra .ra-stage{position:absolute;left:0;top:0;width:1440px;height:900px;transform-origin:0 0;color:var(--ink)}\n.ra .ra-cam{position:absolute;inset:0;transform-origin:0 0;will-change:transform}\n.ra .ra-bg{position:absolute;inset:0;width:1440px;height:900px}\n.ra .ra-abs{position:absolute}\n.ra svg{display:block}\n.ra .ra-col{position:absolute;left:290px;top:66px;width:828px;height:770px;background:#fff}\n.ra .ra-col .sygnet{position:absolute;left:507px;top:485px;width:330px;height:332px}\n.ra .ra-col .szarfa{position:absolute;left:5px;top:-50px;width:14px;height:52px;background:#c7000a;border-radius:0 0 3px 3px}\n.ra .ra-view{position:absolute;left:290px;top:66px;width:828px;height:640px;overflow:hidden;\n        -webkit-mask-image:linear-gradient(#000 90%,transparent);mask-image:linear-gradient(#000 90%,transparent)}\n.ra .ra-chat{position:absolute;left:62px;top:0;width:704px;will-change:transform}\n.ra .ra-bubble{position:absolute;left:0;top:35px;width:668px;padding:12px 16px;background:var(--soft);border-radius:12px;font-size:16px;line-height:24px}\n.ra .ra-acts{position:absolute;top:122px;right:36px;display:flex;gap:18px;color:var(--muted)}\n.ra .ra-think{position:absolute;left:0;top:178px;width:704px}\n.ra .ra-think .ra-head{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--muted);height:24px}\n.ra .ra-spin{width:14px;height:14px}\n.ra .ra-shimmer{background:linear-gradient(90deg,var(--muted) 0%,var(--muted) 40%,#d8d9dc 50%,var(--muted) 60%,var(--muted) 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent}\n.ra .ra-steps{margin:8px 0 0 13px;padding-left:18px;border-left:1px solid var(--line);font-size:14px;line-height:24px;color:var(--muted)}\n.ra .ra-steps div{display:flex;align-items:center;gap:8px}\n.ra .ra-chips{position:absolute;left:0;top:179px;width:704px;padding:10px 16px;border:1px solid var(--line);border-radius:14px;display:grid;grid-template-columns:auto 1fr;gap:10px 16px;align-items:center;font-size:14px;font-weight:500}\n.ra .ra-tag{font-size:12px;font-weight:500;padding:2px 8px;border-radius:6px;background:var(--soft);justify-self:start}\n.ra .ra-reason{position:absolute;left:0;top:330px;width:704px;padding:14px 16px;border:1px solid var(--line);border-radius:14px;display:flex;gap:16px;align-items:center;font-size:14px;font-weight:500}\n.ra .ra-answer{position:absolute;left:0;top:398px;width:704px;font-size:16px;line-height:24px}\n.ra .ra-answer p{margin:0 0 15px}\n.ra .ra-answer ul{margin:0;padding:0 0 0 22px}\n.ra .ra-answer li{margin:0 0 15px}\n.ra .ra-fn{display:inline-flex;align-items:center;gap:2px;font-size:12px;font-weight:500;line-height:16px;padding:0 5px;border-radius:5px;background:var(--soft);vertical-align:1px}\n.ra .ra-used{font-size:12px;font-weight:500;color:var(--ink);margin-top:4px}\n.ra .ra-card{position:absolute;left:352px;width:704px;bottom:204px;background:#fff;border:1px solid var(--line);border-radius:16px;box-shadow:0 16px 40px -16px rgba(20,10,21,.22);padding:16px 20px 16px;transform-origin:50% 100%}\n.ra .ra-card h4{margin:0 0 14px;font-size:14px;font-weight:500;display:flex;justify-content:space-between}\n.ra .ra-card h4 span{font-weight:300;font-size:12px;color:var(--muted)}\n.ra .ra-opt{display:flex;gap:16px;align-items:center;padding:8px 8px;margin:0 -8px;border-radius:10px;position:relative}\n.ra .ra-opt + .ra-opt::before{content:"";position:absolute;left:46px;right:8px;top:0;border-top:1px solid var(--line)}\n.ra .ra-num{flex:none;width:26px;height:26px;border-radius:7px;background:var(--soft);display:grid;place-items:center;font-size:14px;color:var(--muted)}\n.ra .ra-opt b{display:block;font-weight:400;font-size:14px;line-height:20px}\n.ra .ra-opt small{display:block;font-size:12px;line-height:18px;color:var(--muted)}\n.ra .ra-opt.ra-hover{background:var(--soft)}\n.ra .ra-opt.ra-sel .ra-num{background:var(--btn);color:#fff}\n.ra .ra-foot{display:flex;justify-content:flex-end;align-items:center;gap:20px;margin-top:10px;font-size:14px;font-weight:500;color:var(--muted)}\n.ra .ra-go{padding:7px 12px;border-radius:8px;background:var(--btn-off);color:#fff;transition:background .25s}\n.ra .ra-go.ra-on{background:var(--btn)}\n.ra .ra-form{position:absolute;left:500px;top:464px;width:704px;height:120px;background:#fff;border:1px solid var(--line);border-radius:16px;box-shadow:0 12px 32px -12px rgba(20,10,21,.18)}\n.ra .ra-q{position:absolute;left:12px;top:12px;width:678px;font-size:14px;line-height:20px;white-space:pre-wrap}\n.ra .ra-ph{position:absolute;left:12px;top:12px;font-size:14px;line-height:20px;color:var(--faint);opacity:0}\n.ra .ra-caret{display:inline-block;width:1.5px;height:17px;background:var(--ink);vertical-align:-3px;margin-left:1px}\n.ra .ra-bar{position:absolute;left:12px;right:12px;bottom:14px;height:32px;display:flex;align-items:center;gap:20px;color:var(--muted);font-size:14px}\n.ra .ra-bar .ra-pl{display:flex;align-items:center;gap:8px;color:var(--ink)}\n.ra .ra-flag{width:12px;height:12px;border-radius:50%;background:linear-gradient(#f3f3f3 50%,#dc143c 50%);box-shadow:inset 0 0 0 .5px rgba(0,0,0,.15)}\n.ra .ra-mic{margin-left:auto}\n.ra .ra-send{width:32px;height:32px;border-radius:8px;background:var(--btn);display:grid;place-items:center;color:#fff;position:relative}\n.ra .ra-send .ra-stop{position:absolute;inset:0;display:grid;place-items:center;opacity:0}\n.ra .ra-arrow{position:absolute;left:0;top:0;width:22px;height:22px;pointer-events:none;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35));opacity:0;z-index:5}';
const HTML = '<div class="ra-stage" id="ra-stage" aria-hidden="true">\n  <div class="ra-cam" id="ra-cam">\n   <img class="ra-bg" id="ra-bg1" src="assets/img/nextgen/research-anim-v2/bg-1.webp" alt="">\n   <img class="ra-bg" id="ra-bg2" src="assets/img/nextgen/research-anim-v2/bg-2.webp" alt="">\n   <img class="ra-bg" id="ra-bg2b" src="assets/img/nextgen/research-anim-v2/bg-2b.webp" alt="">\n   <img class="ra-bg" id="ra-bg4a" src="assets/img/nextgen/research-anim-v2/bg-4a.webp" alt="">\n\n   <div class="ra-col" id="ra-col"><img class="sygnet" src="assets/img/nextgen/research-anim-v2/sygnet.webp" alt=""><span class="szarfa"></span></div>\n   <div class="ra-view" id="ra-view">\n    <div class="ra-chat" id="ra-chat">\n     <div class="ra-bubble" id="ra-bubble">Jaki okres wypowiedzenia obowiązuje przy umowie najmu lokalu mieszkalnego zawartej na czas nieoznaczony w 2019 r.?</div>\n     <div class="ra-acts" id="ra-acts">\n      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>\n      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>\n     </div>\n\n     <div class="ra-think" id="ra-think">\n      <div class="ra-head">\n       <svg class="ra-spin" id="ra-spin" viewBox="0 0 24 24" fill="currentColor"><g id="ra-dots"></g></svg>\n       <span class="ra-shimmer" id="ra-thinkLabel">Myślę…</span>\n       <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>\n      </div>\n      <div class="ra-steps" id="ra-steps">\n       <div><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M12 5v14" transform="rotate(45 12 12)"/></svg>Załadowana umiejętność: “research-methodology”</div>\n       <div><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>Obecna data: 2026-12-01</div>\n       <div><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg>Wyszukano „"art. 11" "o ochronie praw lokatorów"”</div>\n      </div>\n     </div>\n\n     <div class="ra-chips" id="ra-chips">\n      <span class="ra-tag">Wypowiedzenie</span><span>Wynajmujący</span>\n      <span class="ra-tag">Warunki umowy</span><span>Miesięcznie; brak postanowienia</span>\n     </div>\n     <div class="ra-reason" id="ra-reason"><span class="ra-tag">Przyczyna</span>Zaległości lub naruszenia</div>\n\n     <div class="ra-answer" id="ra-answer">\n      <p><b>Przy wskazanej przyczynie — zaległościach lub naruszeniach po stronie najemcy — termin wypowiedzenia wynosi co najmniej miesiąc, ze skutkiem na koniec miesiąca kalendarzowego</b>, pod warunkiem spełnienia ustawowych przesłanek. Podstawą jest art. 11 ust. 2 ustawy o ochronie praw lokatorów; sam fakt zawarcia umowy w 2019 r. nie wyznacza innego terminu. <span class="ra-fn">🔗1</span></p>\n      <p>Istotne jest rozróżnienie przyczyny:</p>\n      <ul>\n       <li><b>Zaległości płatnicze:</b> najemca musi pozostawać w zwłoce co najmniej za <b>trzy pełne okresy płatności</b>. Przed wypowiedzeniem wynajmujący musi pisemnie uprzedzić go o zamiarze wypowiedzenia i wyznaczyć dodatkowy miesięczny termin na zapłatę zaległych i bieżących należności. <span class="ra-fn">2</span></li>\n       <li><b>Niewłaściwe korzystanie z lokalu</b>, szkody lub rażące bądź uporczywe zakłócanie porządku: konieczne jest wcześniejsze pisemne upomnienie. Nie każde naruszenie umowy uzasadnia wypowiedzenie. <span class="ra-fn">3</span></li>\n       <li><b>Podnajem bez zgody:</b> również obowiązuje co najmniej miesięczny termin na koniec miesiąca kalendarzowego. <span class="ra-fn">4</span></li>\n      </ul>\n      <p>Wypowiedzenie musi być pisemne i wskazywać przyczynę — pod rygorem nieważności. <span class="ra-fn">5</span></p>\n      <div class="ra-used">wykorzystano 5 źródeł</div>\n     </div>\n    </div>\n   </div>\n\n   <!-- karta dopytania (dwie strony) -->\n   <div class="ra-card" id="ra-card">\n    <div id="ra-page1">\n     <h4>Kto zamierza wypowiedzieć umowę i z jakiego powodu? <span>‹ &nbsp;1/2&nbsp; ›</span></h4>\n     <div class="ra-opt"><span class="ra-num">1</span><span><b>Najemca — zwykłe wypowiedzenie</b><small>Najemca chce zakończyć najem bez powoływania się na szczególne naruszenia.</small></span></div>\n     <div class="ra-opt" id="ra-o12"><span class="ra-num">2</span><span><b>Wynajmujący</b><small>Wskaż w odpowiedzi powód wypowiedzenia, np. zaległości lub zamiar zamieszkania w lokalu.</small></span></div>\n     <div class="ra-opt"><span class="ra-num">3</span><span><b>Najemca — wady lokalu</b><small>Najemca chce zakończyć najem z powodu wad lub zagrożenia zdrowia.</small></span></div>\n    </div>\n    <div id="ra-page2" style="display:none">\n     <h4>Z jakiego powodu wynajmujący chce wypowiedzieć umowę? <span>‹ &nbsp;2/2&nbsp; ›</span></h4>\n     <div class="ra-opt" id="ra-o21"><span class="ra-num">1</span><span><b>Zaległości lub naruszenia</b><small>Opisz zaległości, naruszenia umowy lub podnajem bez zgody oraz dotychczasowe pisemne upomnienia.</small></span></div>\n     <div class="ra-opt"><span class="ra-num">2</span><span><b>Zamieszkanie właściciela lub rodziny</b><small>Podaj, kto ma zamieszkać w lokalu i czy najemca ma inne mieszkanie lub otrzyma lokal zamienny.</small></span></div>\n     <div class="ra-opt"><span class="ra-num">3</span><span><b>Inny powód lub bez powodu</b><small>Opisz powód, np. sprzedaż albo remont, lub potwierdź, że chodzi po prostu o zakończenie najmu.</small></span></div>\n    </div>\n    <div class="ra-foot"><span>Pomiń</span><span class="ra-go" id="ra-go">Dalej</span></div>\n   </div>\n\n   <div class="ra-form" id="ra-form">\n    <div class="ra-q" id="ra-qbox"><span id="ra-typed"></span><span class="ra-caret" id="ra-caret"></span></div>\n    <div class="ra-ph" id="ra-ph1">Wprowadź pytanie lub polecenie…</div>\n    <div class="ra-ph" id="ra-ph2">Proszę odpowiedzieć na powyższe pytanie, aby kontynuować.</div>\n    <div class="ra-bar">\n     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>\n     <span class="ra-pl"><span class="ra-flag"></span>Polska <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9a9da3" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg></span>\n     <svg class="ra-mic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>\n     <span class="ra-send" id="ra-send"><svg id="ra-up" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg><span class="ra-stop" id="ra-stop"><svg width="10" height="10" viewBox="0 0 10 10"><rect width="10" height="10" rx="2" fill="#fff"/></svg></span></span>\n    </div>\n   </div>\n\n   <svg class="ra-arrow" id="ra-arrow" viewBox="0 0 24 24"><path d="M5 2.5v17.2l4.3-4.1 2.9 6.6 2.7-1.2-2.8-6.5H18L5 2.5Z" fill="#111" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>\n  </div>\n </div>';
let root, built=false;
function mount(host, base){
  if (root) return root;
  const st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
  root=document.createElement('div'); root.className='ra'; root.id='ra'; root.setAttribute('role','img');
  root.setAttribute('aria-label','Noxtua NextGen: pytanie o okres wypowiedzenia najmu, dwa pytania doprecyzowujące i odpowiedź z przypisami oraz panelem źródeł');
  root.innerHTML=base?HTML.replace(/src="assets\//g,'src="'+base+'assets/'):HTML; host.appendChild(root);
  const stage=root.querySelector('#ra-stage');
  const fit=()=>stage.style.transform='scale('+(root.clientWidth/1440)+')';
  new ResizeObserver(fit).observe(root); fit();
  return root;
}
const $ = id => root.querySelector('#'+id);
const Q = "Jaki okres wypowiedzenia obowiązuje przy umowie najmu lokalu mieszkalnego zawartej na czas nieoznaczony w 2019 r.?";

// spinner: 8 kropek o malejącej jasności
function dots(){ $('ra-dots').innerHTML = [...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return `<circle cx="${12+8*Math.sin(a)}" cy="${12-8*Math.cos(a)}" r="2" opacity="${(i+1)/8}"/>`}).join(''); }

// krzywe: jeden charakter ruchu w całej scenie
const M = { out:'expo.out', io:'power3.inOut', in:'power2.in', cam:'power2.inOut', fast:.25, mid:.45, slow:.8, climax:1.8, shift:8 };
const OUT = M.out, IO = M.io, CAM = M.cam;

// kamera: zbliżenie tak, by punkt (cx, cy) był w środku kadru
const cam = (cx, cy, z) => ({ x: 720 - cx*z, y: 450 - cy*z, scale: z });
const FULL = { x:0, y:0, scale:1 };
// punkt i siła zbliżenia w kulminacji: środek odpowiedzi i panelu źródeł
const ZOOM = [880, 440, 1.3];

// rytm pisania jak u człowieka
function typingDelays(text){
  let seed = 7; const r = () => (seed = (seed*9301+49297)%233280)/233280;
  return [...text].map((ch,i) => {
    let d = (0.014 + r()*0.013)*.6;              // szybko – liczy się, że jest pytanie
    if (ch === ' ') d += (0.03 + r()*0.03)*.6;    // oddech między słowami
    if (r() < 0.04) d += 0.1;                     // od czasu do czasu krótka przerwa
    if (text.slice(i,i+4) === '2019') d += 0.3;   // zawahanie przed liczbą
    return d;
  });
}

// strzałka: dojazd po łuku, potem klik (wciśnięcie strzałki i celu)
function moveArrow(tl, to, at, dur=.85){
  tl.to('#ra-arrow', { duration:dur, ease:IO,
    keyframes:[{ x: () => (gsap.getProperty('#ra-arrow','x')+to[0])/2 + 30, y: () => (gsap.getProperty('#ra-arrow','y')+to[1])/2 - 40, ease:'sine.out' },
               { x: to[0], y: to[1], ease:'sine.in' }] }, at);
}
function click(tl, target, at){
  tl.to('#ra-arrow', { scale:.82, duration:.09, ease:'power2.out', transformOrigin:'5px 3px' }, at)
    .to(target,  { scale:.95, duration:.09, ease:'power2.out' }, at)
    .to(['#ra-arrow', target], { scale:1, duration:.25, ease:'power2.out' }, at + .09);
}

let tl, loops = [];
function reset(){
  loops.forEach(l => l.kill()); loops = [];
  gsap.set('#ra-cam', { ...FULL, transformOrigin:'0 0' });
  gsap.set(['#ra-bg2','#ra-bg2b','#ra-bg4a','#ra-col','#ra-view','#ra-ph1','#ra-ph2','#ra-card','#ra-arrow','#ra-stop'], { opacity:0 });
  gsap.set(['#ra-bg1','#ra-up','#ra-caret'], { opacity:1 }); gsap.set('#ra-caret',{visibility:'visible'}); gsap.set('#ra-steps',{opacity:1, height:'auto', marginTop:8}); gsap.set('#ra-spin',{opacity:1,width:14,marginRight:0}); gsap.set('#ra-thinkLabel',{clearProps:'color,backgroundImage'});
  gsap.set('#ra-form', { left:500, top:464, boxShadow:'0 12px 32px -12px rgba(20,10,21,.18)' });
  gsap.set('#ra-send', { backgroundColor:'#1d0f1f', scale:1 });
  gsap.set(['#ra-bubble','#ra-acts','#ra-think','#ra-chips','#ra-reason','#ra-steps > div','#ra-answer > *'], { opacity:0, y:0 });
  gsap.set('#ra-chat', { y:0 });
  gsap.set('#ra-arrow', { x:1330, y:780, scale:1 });
  gsap.set('#ra-page1', { display:'block', opacity:1, x:0 }); gsap.set('#ra-page2', { display:'none', opacity:1, x:0 });
  gsap.set('#ra-think', { top:178 }); gsap.set('#ra-typed', { y:0, opacity:1 }); gsap.set('#ra-card', { y:0, scale:1 });
  document.querySelectorAll('.ra-opt').forEach(o => o.classList.remove('ra-hover','ra-sel'));
  $('ra-go').classList.remove('ra-on'); $('ra-go').textContent = 'Dalej';
  $('ra-thinkLabel').textContent = 'Myślę…'; $('ra-typed').textContent = ''; $('ra-typed').style.opacity = 1;
}

function build(){
  reset();
  const blink = gsap.to('#ra-caret', { opacity:0, duration:.5, repeat:-1, yoyo:true, ease:'steps(1)' });
  const spin = gsap.to('#ra-spin', { rotation:360, duration:1, repeat:-1, ease:'none', paused:true });
  const shim = gsap.fromTo('#ra-thinkLabel', { backgroundPosition:'100% 0' }, { backgroundPosition:'-150% 0', duration:1.6, repeat:-1, ease:'none', paused:true });
  loops.push(blink, spin, shim);

  tl = gsap.timeline({ delay:.4 });

  // 1. zbliżenie na pole pytania i pisanie
  let t = 0.5;
  tl.call(() => { blink.pause(); gsap.set('#ra-caret',{opacity:1}); }, null, t);
  typingDelays(Q).forEach((d,i) => { t += d; tl.call(() => $('ra-typed').textContent = Q.slice(0,i+1), null, t); });
  tl.call(() => blink.restart(), null, t + .05);

  // 2. strzałka do „Wyślij” i klik
  tl.to('#ra-arrow', { opacity:1, duration:.3 }, t + .3);
  moveArrow(tl, [1180, 556], t + .2, .75);
  const tSend = t + 1.0;
  click(tl, '#ra-send', tSend);
  tl.set('#ra-caret', { visibility:'hidden' }, tSend);

  // 3. wysłanie: kamera się oddala, pole zjeżdża na dół, pytanie pojawia się w dymku
  const tGo = tSend + .25;
  tl.to('#ra-typed', { opacity:0, y:-8, duration:.25, ease:'power2.in' }, tGo)
    .to('#ra-arrow', { opacity:0, duration:.3 }, tGo)
    .to(['#ra-bg2','#ra-col','#ra-view'], { opacity:1, duration:.5, ease:'power1.out' }, tGo + .15)
    .to('#ra-form', { left:352, top:708, boxShadow:'0 0px 0px 0px rgba(20,10,21,0)', duration:.9, ease:IO }, tGo + .1)
    .to('#ra-ph1', { opacity:1, duration:.3 }, tGo + .8)
    .to('#ra-up', { opacity:0, duration:.2 }, tGo + .4).to('#ra-stop', { opacity:1, duration:.2 }, tGo + .4)
    .fromTo('#ra-bubble', { opacity:0, y:24 }, { opacity:1, y:0, duration:.8, ease:OUT }, tGo + .45)
    .fromTo('#ra-acts', { opacity:0 }, { opacity:1, duration:.4 }, tGo + .9);

  // 4. „Myślę…” – kręcący się loader i połysk na tekście, kolejne kroki
  const tThink = tGo + .6;
  tl.call(() => { spin.play(); shim.play(); }, null, tThink)
    .fromTo('#ra-think', { opacity:0, y:8 }, { opacity:1, y:0, duration:.5, ease:OUT }, tThink)
    .fromTo('#ra-steps > div:nth-child(-n+2)', { opacity:0, y:6 }, { opacity:1, y:0, duration:.5, ease:OUT, stagger:.35 }, tThink + .45);

  // 5. karta dopytania wysuwa się spod pola; kamera najeżdża na kartę
  const tCard = tThink + .95;
  tl.to('#ra-think', { opacity:0, duration:.3 }, tCard - .1)
    .call(() => { spin.pause(); shim.pause(); }, null, tCard + .2)
    .to('#ra-ph1', { opacity:0, duration:.25 }, tCard).to('#ra-ph2', { opacity:1, duration:.35 }, tCard + .2)
    .to('#ra-send', { backgroundColor:'#8f8590', duration:.3 }, tCard).to('#ra-stop', { opacity:0, duration:.2 }, tCard).to('#ra-up', { opacity:1, duration:.2 }, tCard)
    .fromTo('#ra-card', { opacity:0, y:28, scale:.97 }, { opacity:1, y:0, scale:1, duration:.7, ease:OUT }, tCard)
    .fromTo('#ra-page1 > *', { opacity:0, y:8 }, { opacity:1, y:0, duration:.5, ease:OUT, stagger:.07 }, tCard + .12);

  // 6. wybór „Wynajmujący” → „Dalej”
  const tA = tCard + .8;
  tl.set('#ra-arrow', { x:1000, y:720 }, tA).to('#ra-arrow', { opacity:1, duration:.3 }, tA);
  moveArrow(tl, [468, 550], tA, .7);
  tl.call(() => $('ra-o12').classList.add('ra-hover'), null, tA + .6);
  click(tl, '#ra-o12', tA + .85);
  tl.call(() => { $('ra-o12').classList.add('ra-sel'); $('ra-go').classList.add('ra-on'); }, null, tA + .9);
  moveArrow(tl, [1008, 662], tA + 1.15, .6);
  tl.call(() => $('ra-o12').classList.remove('ra-hover'), null, tA + 1.2);
  click(tl, '#ra-go', tA + 1.75);

  // 7. druga strona karty – „Zaległości lub naruszenia” → „Wyślij”
  const tB = tA + 1.95;
  tl.to('#ra-page1', { opacity:0, x:-24, duration:.3, ease:'power2.in' }, tB)
    .call(() => { gsap.set('#ra-page1',{display:'none'}); gsap.set('#ra-page2',{display:'block'}); $('ra-go').classList.remove('ra-on'); $('ra-go').textContent = 'Wyślij'; }, null, tB + .3)
    .fromTo('#ra-page2', { opacity:0, x:24 }, { opacity:1, x:0, duration:.55, ease:OUT, immediateRender:false }, tB + .3);
  moveArrow(tl, [486, 496], tB + .5, .7);
  tl.call(() => $('ra-o21').classList.add('ra-hover'), null, tB + 1.1);
  click(tl, '#ra-o21', tB + 1.35);
  tl.call(() => { $('ra-o21').classList.add('ra-sel'); $('ra-go').classList.add('ra-on'); }, null, tB + 1.4);
  moveArrow(tl, [1004, 662], tB + 1.65, .6);
  tl.call(() => $('ra-o21').classList.remove('ra-hover'), null, tB + 1.7);
  click(tl, '#ra-go', tB + 2.25);

  // 8. karta znika, podsumowanie wyborów i szukanie
  const tS = tB + 2.45;
  tl.to('#ra-arrow', { opacity:0, duration:.3 }, tS)
    .to('#ra-card', { opacity:0, y:16, scale:.98, duration:.4, ease:'power2.in' }, tS)
    .to('#ra-ph2', { opacity:0, duration:.25 }, tS + .2).to('#ra-ph1', { opacity:1, duration:.35 }, tS + .4)
    .to('#ra-send', { backgroundColor:'#1d0f1f', duration:.3 }, tS + .3).to('#ra-up', { opacity:0, duration:.2 }, tS + .3).to('#ra-stop', { opacity:1, duration:.2 }, tS + .3)
    .fromTo('#ra-chips', { opacity:0, y:12 }, { opacity:1, y:0, duration:.7, ease:OUT }, tS + .5)
    .to('#ra-bg2b', { opacity:1, duration:.5 }, tS + .6)
    .set('#ra-think', { top:288 }, tS + .5)
    .call(() => { $('ra-thinkLabel').textContent = 'Szukam…'; gsap.set('#ra-steps > div',{opacity:0}); spin.play(); shim.play(); }, null, tS + .6)
    .fromTo('#ra-think', { opacity:0, y:8 }, { opacity:1, y:0, duration:.5, ease:OUT }, tS + .6)
    .to('#ra-steps > div', { opacity:1, y:0, duration:.5, ease:OUT, stagger:.25, startAt:{ y:6 } }, tS + .85);

  // 9. odpowiedź – akapity wchodzą kolejno, źródło w panelu
  const tR = tS + 1.2;
  tl.call(() => { $('ra-thinkLabel').textContent = 'Szukano 1, odczytano 1, użyto 3 tool'; spin.pause(); shim.pause(); }, null, tR)
    .to('#ra-steps', { opacity:0, height:0, marginTop:0, duration:.4, ease:'power2.inOut' }, tR)
    .to('#ra-spin', { opacity:0, width:0, marginRight:-10, duration:.3 }, tR)
    .to('#ra-thinkLabel', { color:'#70737a', backgroundImage:'none', duration:0 }, tR)
    .fromTo('#ra-reason', { opacity:0, y:12 }, { opacity:1, y:0, duration:.6, ease:OUT }, tR + .2)
    .to('#ra-bg4a', { opacity:1, duration:.5 }, tR + .9)
    .fromTo('#ra-answer > *', { opacity:0, y:M.shift }, { opacity:1, y:0, duration:M.slow, ease:OUT, stagger:.3 }, tR + .45)
    .to('#ra-stop', { opacity:0, duration:.2 }, tR + 1.4).to('#ra-up', { opacity:1, duration:.2 }, tR + 1.4);

  // 10. kulminacja – jedno, wolne zbliżenie na odpowiedź ze źródłem w panelu, potem spokojny powrót
  const tC = tR + 1.3;
  tl.to('#ra-cam', { ...cam(ZOOM[0], ZOOM[1], ZOOM[2]), duration:M.climax, ease:CAM }, tC)
    .to('#ra-cam', { ...FULL, duration:1.4, ease:CAM }, tC + M.climax + 2.2);
}


const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
function prep(){ if(!built){ dots(); built=true; } tl && tl.kill(); }
let loopOn=false, loopT=null;
function play(loop){ if(!root) return; if(loop!==undefined) loopOn=!!loop; clearTimeout(loopT); prep(); gsap.set(root.querySelector('#ra-cam'),{opacity:1}); build(); if(RM){ tl.progress(1).pause(); loops.forEach(l=>l.pause()); return; }
  if(loopOn) tl.eventCallback('onComplete', ()=>{ loopT=setTimeout(()=>{ gsap.to(root.querySelector('#ra-cam'),{opacity:0,duration:.5,ease:'power2.in',onComplete:()=>{ play(); gsap.fromTo(root.querySelector('#ra-cam'),{opacity:0},{opacity:1,duration:.5}); }}); }, 4000); });
  if(!root._io){ root._io=new IntersectionObserver(es=>es.forEach(e=>{ if(!tl||tl.progress()===1) return; if(e.isIntersecting) tl.resume(); else tl.pause(); }),{threshold:.25}); root._io.observe(root); } }
function final(){ if(!root) return; prep(); build(); tl.progress(1).pause(); loops.forEach(l=>l.pause()); }
function first(){ if(!root) return; prep(); build(); tl.pause(0); loops.forEach(l=>l.pause()); }
function stop(){ clearTimeout(loopT); tl && tl.pause(); loops.forEach(l=>l.pause()); }
window.ResearchAnim = { mount, play, stop, final, first };
})();
