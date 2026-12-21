/* Animacje Research (v2, wygląd NextGen 14.12) osadzone w prototypie:
   - strona główna, „Od pytania do gotowego dokumentu”, zakładka Research – wersja kompaktowa (ResearchFlow),
   - góra podstrony Research – wersja pełna (desktop ≥1024: ResearchAnim, tablet/telefon: ResearchFull).
   Start po wejściu w kadr, pętla; prefers-reduced-motion → stan końcowy. Pozostałe zakładki: dotychczasowe zrzuty. */
(function(){
if (!window.gsap || !window.ResearchFlow) return;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const W = () => document.documentElement.clientWidth;
const css = document.createElement('style');
css.textContent = `
.rd-hide{display:none!important}
.rd-glass{width:100%;box-sizing:border-box;padding:8px;border-radius:22px;background:rgba(255,255,255,.5);border:1px solid #f0f0f2;
  -webkit-backdrop-filter:blur(34px);backdrop-filter:blur(34px);box-shadow:0 8px 22px -16px rgba(0,0,0,.18),0 1px 2px rgba(0,0,0,.04);position:relative;color-scheme:light}
.rd-f{position:relative;overflow:hidden;border-radius:13px;border:1px solid #f0f0f2;background:#fff;color:#18181b}
.rd-f > .ra{position:absolute!important;inset:0}
.rd-f img:not(.ra-bg){max-width:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:none!important;aspect-ratio:330/332!important;height:auto!important}
.rd-f img.ra-bg{max-width:none!important;width:1440px!important;height:900px!important;aspect-ratio:auto!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:none!important;object-fit:fill!important}
/* gryf Becka: stały rozmiar mimo stylów zrzutów prototypu */
.rd-f img.nx-sygnet,.rd-f img.nxa-sygnet,.rd-f img.rf-sygnet,.rd-f img.rx-sygnet,.rd-f img.pj-sygnet{width:330px!important;max-width:39%!important;height:auto!important}
.show-stage .rd-glass{position:relative;z-index:1}
.show-stage .rd-f{aspect-ratio:16/10}
@media(max-width:767px){.show-stage .rd-f{aspect-ratio:4/5}}
.shot-band .rd-glass{max-width:1120px;margin-inline:auto}
.shot-band .rd-glass[data-v=desk] .rd-f{aspect-ratio:16/10}
.shot-band .rd-glass[data-v=tab] .rd-f{aspect-ratio:4/3}
.shot-band .rd-glass[data-v=mob] .rd-f{aspect-ratio:9/16}
`;
document.head.appendChild(css);
function frame(host){
  const g = document.createElement('div'); g.className = 'rd-glass';
  const f = document.createElement('div'); f.className = 'rd-f';
  g.appendChild(f); host.appendChild(g); return f;
}
// odtwarzanie tylko, gdy kadr jest widoczny
function watch(el, anim, active){
  let on = false;
  new IntersectionObserver(es => es.forEach(e => {
    const vis = e.isIntersecting && active();
    if (vis && !on){ on = true; RM ? anim.final() : anim.play(); }
    else if (!e.isIntersecting && on){ on = false; anim.stop(); anim.first(); }
  }), { threshold: .35 }).observe(el);
  return { reset(){ on = false; } };
}
// strona główna – zakładki z animacją: Research (0), Projekty (1); pozostałe – zrzuty
const stage = document.querySelector('#jak-to-dziala .show-stage'), img = document.getElementById('showImg');
if (stage && img){
  const ptr = W() < 768 ? 'touch' : 'mouse';
  const anims = {};
  const add = (i, make) => { const f = frame(stage); const a = make(f); a.first(); f.parentElement.classList.add('rd-hide'); anims[i] = { f, a, w: null }; };
  add('0', f => ResearchFlow.create(f, { questions:2, loop:true, pointer: ptr }));
  if (window.NxProjects) add('1', f => NxProjects.create(f, { layout:'compact', loop:true, pointer: ptr }));
  let cur = null;
  const show = i => {
    cur = i;
    Object.entries(anims).forEach(([k, o]) => { const on = k === i; o.f.parentElement.classList.toggle('rd-hide', !on); if (!on){ o.a.stop(); o.a.first(); o.w && o.w.reset(); } });
    img.classList.toggle('rd-hide', !!anims[i]);
    if (anims[i]){ RM ? anims[i].a.final() : anims[i].a.play(); }
  };
  Object.entries(anims).forEach(([k, o]) => { o.w = watch(o.f, o.a, () => cur === k); });
  const sel = document.querySelector('#jak-to-dziala [role=tab][aria-selected=true]');
  cur = sel ? sel.dataset.i : '0';
  Object.entries(anims).forEach(([k, o]) => o.f.parentElement.classList.toggle('rd-hide', k !== cur));
  img.classList.toggle('rd-hide', !!anims[cur]);
  document.querySelectorAll('#jak-to-dziala [role=tab]').forEach(t => t.addEventListener('click', () => show(t.dataset.i)));
}
// podstrona Research – wariant według szerokości; przy zmianie progu (1024/768) budowany od nowa
const band = document.querySelector('[data-page="research"] .shot-band');
const mock = band && band.querySelector('img.mock');
if (band && mock){
  const kind = () => W() >= 1024 ? 'desk' : W() >= 768 ? 'tab' : 'mob';
  let cur = null, glass = null, a = null, io = null;
  function build(){
    const k = kind(); if (k === cur) return; cur = k;
    if (a){ try{ a.stop(); }catch(e){} } if (io) io.disconnect(); if (glass) glass.remove();
    const f = frame(band); glass = f.parentElement; glass.dataset.v = k;
    if (k === 'desk' && window.ResearchAnim){ ResearchAnim.mount(f); a = { play:()=>ResearchAnim.play(true), final:()=>ResearchAnim.final(), first:()=>ResearchAnim.first(), stop:()=>ResearchAnim.stop() }; }
    else if (window.ResearchFull) a = ResearchFull.create(f, { layout: k === 'mob' ? 'mobile' : 'tablet', loop:true });
    else { glass.remove(); glass = null; mock.classList.remove('rd-hide'); return; }
    a.first(); mock.classList.add('rd-hide');
    let on = false;
    io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && !on){ on = true; RM ? a.final() : a.play(); }
      else if (!e.isIntersecting && on){ on = false; a.stop(); a.first(); }
    }), { threshold: .35 }); io.observe(f);
  }
  build();
  let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(build, 200); });
}

// podstrona Projekty – pełna animacja (desktop / tablet / telefon), przy zmianie progu budowana od nowa
const pBand = document.querySelector('[data-page="projekty"] .shot-band');
const pMock = pBand && pBand.querySelector('img.mock');
if (pBand && pMock && window.NxProjects){
  const kind = () => W() >= 1024 ? 'desk' : W() >= 768 ? 'tab' : 'mob';
  let cur = null, glass = null, a = null, io = null;
  function build(){
    const k = kind(); if (k === cur) return; cur = k;
    if (a){ try{ a.stop(); }catch(e){} } if (io) io.disconnect(); if (glass) glass.remove();
    const f = frame(pBand); glass = f.parentElement; glass.dataset.v = k;
    a = NxProjects.create(f, { layout: k === 'desk' ? 'desktop' : k === 'tab' ? 'tablet' : 'mobile', loop:true });
    a.first(); pMock.classList.add('rd-hide');
    let on = false;
    io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && !on){ on = true; RM ? a.final() : a.play(); }
      else if (!e.isIntersecting && on){ on = false; a.stop(); a.first(); }
    }), { threshold: .35 }); io.observe(f);
  }
  build();
  let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(build, 200); });
}
})();
