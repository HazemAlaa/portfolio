const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const CATS=[['all','الكل','All'],['motion','موشن جرافيك','Motion'],['ai','ذكاء اصطناعي و3D','AI and 3D'],['medical','طبي','Medical'],['brand','شركات وبراندات','Brands'],['youtube','يوتيوب','YouTube']];
const FIRST=10;
let lang='ar',cat='all',all=false,shown=[],at=0;
const t=(ar,en)=>lang==='ar'?ar:en;
$$('[data-en]').forEach(e=>e.dataset.ar=e.textContent);

const count=n=>lang==='en'?`${n} client${n>1?'s':''}`:n===1?'عميل واحد':n<=10?`${n} عملاء`:`${n} عميلًا`;
function countries(){
  $('#countries').innerHTML=COUNTRIES.filter(c=>c.clients.length).map(c=>`<div class="country"><div><h3>${t(c.ar,c.en)}</h3><p>${count(c.clients.length)}</p></div>
  <ul class="logos">${c.clients.map(k=>k.photo?`<li class="who"><img src="logos/${k.id}.jpg" width="64" height="64" alt="" loading="lazy"><span>${k.name}</span></li>`:`<li><img src="logos/${k.id}.png" width="${k.w}" height="${k.h}" alt="${k.name}" title="${k.name}" loading="lazy"></li>`).join('')}</ul></div>`).join('');
}
function filters(){
  $('#filters').innerHTML=CATS.map(([id,ar,en])=>`<button type="button" class="pill" data-cat="${id}" aria-pressed="${id===cat}">${t(ar,en)}</button>`).join('');
}
function grid(){
  shown=WORKS.filter(w=>cat==='all'||w.cat===cat);
  const cut=cat==='all'&&!all;
  $('#grid').innerHTML=(cut?shown.slice(0,FIRST):shown).map((w,i)=>`<button type="button" class="tile${w.yt?' wide':''}" data-i="${i}">
  <span class="frame"><img src="work/${w.id}-blue.jpg" alt="" loading="lazy"><img class="full" src="work/${w.id}.jpg" alt="" loading="lazy"></span>
  <strong>${t(w.ar,w.en)}</strong><small>${w.client}</small></button>`).join('');
  $('#more').hidden=!cut;
  $('#more').textContent=t(`اعرض كل الأعمال (${shown.length})`,`Show all work (${shown.length})`);
  watch();
}
function jobs(){
  $('#jobs').innerHTML=JOBS.map((j,i)=>`<details class="job"${i?'':' open'}><summary><div><b>${t(j.rar,j.ren)}</b><span>${t(j.car,j.cen)}</span></div><time>${t(j.tar,j.ten)}</time>
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></summary><ul>${t(j.lar,j.len).map(x=>`<li>${x}</li>`).join('')}</ul></details>`).join('');
}
function setLang(l){
  lang=l;const h=document.documentElement;h.lang=l;h.dir=l==='ar'?'rtl':'ltr';h.style.setProperty('--side',l==='ar'?1:-1);
  $$('[data-en]').forEach(e=>e.textContent=t(e.dataset.ar,e.dataset.en));
  $('#lang').textContent=t('English','العربية');$('#lang').lang=t('en','ar');
  document.title=t('حازم علاء الدين | مونتير وموشن جرافيك','Hazem Alaa Eldin | Video editor and motion designer');
  $('.nav').setAttribute('aria-label',t('القائمة الرئيسية','Main menu'));$('#filters').setAttribute('aria-label',t('تصفية الأعمال','Filter work'));
  countries();filters();grid();jobs();
  
}

/* tiles: blue at rest, real color while active */
function play(tile){
  if(tile.classList.contains('on'))return;tile.classList.add('on');if(calm||shown[tile.dataset.i].yt)return;
  let v=$('video',tile);
  if(!v){v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.src=`work/${shown[tile.dataset.i].id}-loop.mp4`;v.onplaying=()=>v.classList.add('ready');$('.frame',tile).append(v)}
  v.play().catch(()=>{});
}
function stop(tile){tile.classList.remove('on');$('video',tile)?.pause()}
const touch=matchMedia('(hover:none)').matches;let io;
function watch(){
  io?.disconnect();if(!touch)return;
  io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?play(e.target):stop(e.target)),{rootMargin:'-38% 0px -38% 0px'});
  $$('.tile').forEach(x=>io.observe(x));
}
const g=$('#grid');
if(!touch){
  g.addEventListener('pointerover',e=>{const x=e.target.closest('.tile');if(x)play(x)});
  g.addEventListener('pointerout',e=>{const x=e.target.closest('.tile');if(x&&!x.contains(e.relatedTarget))stop(x)});
}
g.addEventListener('click',e=>{const x=e.target.closest('.tile');if(x)openWork(+x.dataset.i)});
$('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return;cat=b.dataset.cat;$$('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));grid()});
$('#more').onclick=()=>{all=true;grid();$$('.tile')[FIRST]?.focus({preventScroll:true})};

/* player */
const dlg=$('#player'),pv=$('#pv');
function openWork(i){
  at=i;const w=shown[i];clear();dlg.classList.toggle('wide',!!w.yt);pv.hidden=!!w.yt;
  if(w.yt){
    const f=document.createElement('iframe');
    f.src=`https://www.youtube-nocookie.com/embed/${w.yt}?autoplay=1&rel=0`;f.title=t(w.ar,w.en);
    f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
    $('.screen').append(f);
  }else{pv.poster=`work/${w.id}.jpg`;pv.src=`work/${w.id}.mp4`}
  $('#pt').textContent=t(w.ar,w.en);$('#pc').textContent=w.client;$('#pd').textContent=t(w.dar,w.den);
  if(!dlg.open)dlg.showModal();if(!w.yt)pv.play().catch(()=>{});
}
$('#next').onclick=()=>openWork((at+1)%shown.length);
$('#close').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
function clear(){pv.pause();pv.removeAttribute('src');pv.load();$('.screen').replaceChildren(pv)}
dlg.addEventListener('close',()=>{if(!dlg.open)clear()});

/* WhatsApp opens on click; the number is not printed on the page */
$$('.wa').forEach(b=>b.onclick=()=>window.open('https://wa.me/'+[...atob('OTU5NDg2MjEwMTAy')].reverse().join(''),'_blank','noopener'));

/* hero loops run only while visible */
if(!calm)new IntersectionObserver(([e])=>$$('#stack video').forEach(v=>e.isIntersecting?v.play().catch(()=>{}):v.pause())).observe($('#stack'));
$('#lang').onclick=()=>{setLang(lang==='ar'?'en':'ar');try{localStorage.setItem('lang',lang)}catch{}};
let saved;try{saved=localStorage.getItem('lang')}catch{}
setLang(document.documentElement.dataset.start||(saved==='en'?'en':'ar')); // en.html always starts in English
