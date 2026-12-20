(()=>{
const Q=window.Q,$=i=>document.getElementById(i),ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const ls={get:(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const sj=new Set(Q.sj),sOf=new Uint8Array(6237);
Q.s.forEach((s,i)=>{for(let a=s[3];a<s[3]+s[1];a++)sOf[a]=i});
const idx=(l,max,a)=>{let lo=1,hi=max;while(lo<hi){const m=(lo+hi+1)>>1;l[m]<=a?lo=m:hi=m-1}return lo};
const pgOf=a=>idx(Q.p,604,a);
let cur=ls.get('pg',1),fs=ls.get('fz',0),bms=ls.get('bm',[]),sel=0;
const toast=m=>{const t=$('toast');t.textContent=m;t.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>t.hidden=true,1800)};

function show(p,hit){
 p=Math.max(1,Math.min(604,p|0||1));cur=p;ls.set('pg',p);closeAct();
 const a0=Q.p[p],a1=Q.p[p+1]-1,segs=[];let h='',last=-1,saj=false;
 for(let a=a0;a<=a1;a++){
  const si=sOf[a],S=Q.s[si],n=a-S[3]+1;
  if(si!==last){segs.push({si,f:n,t:n});last=si;
   if(n===1){h+=`<div class="sh">سورة ${S[0]}</div>`;if(si!==0&&si!==8)h+='<div class="bs">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>'}}
  segs[segs.length-1].t=n;
  const g=sj.has(a);saj=saj||g;
  h+=`<span class="v${g?' sg':''}${a===hit?' hit':''}" data-a="${a}">${Q.t[a-1]} <i class="n">${ar(n)}</i></span> `;
 }
 $('tx').innerHTML=h;$('tx').className=p<=2?'c':'';
 $('top').innerHTML=segs.map(g=>{const S=Q.s[g.si];return `<div><span><b>سورة ${S[0]}</b></span><span>عدد آياتها ${ar(S[1])}</span><span>الآيات من ${ar(g.f)} إلى ${ar(g.t)}</span></div>`}).join('');
 const j=idx(Q.j,30,a0),q=idx(Q.h,240,a0),jp=p-pgOf(Q.j[j])+1;
 $('bot').innerHTML=`<span>الصفحة ${ar(p)}</span><span>الجزء ${ar(j)}</span><span>الحزب ${ar(Math.ceil(q/4))}</span><span>الربع ${ar((q-1)%4+1)}</span><span>ترتيبها في الجزء ${ar(jp)}</span>`+(saj?'<span class="sg">سجدة</span>':'');
 $('bMark').classList.toggle('on',bms.includes(p));
 $('body').scrollTop=0;fit();
 if(hit){const e=$('tx').querySelector('.hit');e&&e.scrollIntoView({block:'center'})}
}
function fit(){const b=$('body');if(fs){b.style.fontSize=fs+'px';return}let s=Math.min(30,Math.max(18,innerWidth/11));b.style.fontSize=s+'px';while(b.scrollHeight>b.clientHeight+1&&s>15){s-=.5;b.style.fontSize=s+'px'}}
const go=d=>show(cur+d);

// navigation
$('bPrev').onclick=()=>go(-1);$('bNext').onclick=()=>go(1);
const sz=()=>parseFloat($('body').style.fontSize)||24,setFz=v=>{fs=v;ls.set('fz',fs);fit();toast(fs?'حجم الخط '+ar(Math.round(fs)):'حجم الخط: تلقائي')};
$('bMax').onclick=()=>setFz(Math.min(64,Math.round(sz())+3));
$('bMin').onclick=()=>setFz(Math.max(14,Math.round(sz())-3));
$('fzA').onclick=()=>{shut();setFz(0)};
$('bAuto').onclick=()=>setFz(0);
$('bMark').onclick=()=>{const i=bms.indexOf(cur);i<0?bms.push(cur):bms.splice(i,1);ls.set('bm',bms);$('bMark').classList.toggle('on',i<0);toast(i<0?'تم حفظ الموضع':'أُزيل الموضع المحفوظ')};
let x0=0,y0=0;const fr=$('frame');
fr.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
fr.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)>70&&Math.abs(dy)<60)go(dx>0?1:-1)},{passive:true});
addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(1);if(e.key==='ArrowRight')go(-1)});
addEventListener('resize',fit);

// ayah actions
function closeAct(){$('act').hidden=true;document.querySelectorAll('.sel').forEach(e=>e.classList.remove('sel'));sel=0}
const ref=a=>{const S=Q.s[sOf[a]];return {S,n:a-S[3]+1}};
$('tx').onclick=e=>{const v=e.target.closest('.v');if(!v)return;const a=+v.dataset.a;const was=sel===a;closeAct();if(was)return;
 sel=a;v.classList.add('sel');v.classList.remove('hit');const r=ref(a);$('actT').textContent=Q.t[a-1]+' ﴿'+ar(r.n)+'﴾';$('act').hidden=false};
const full=()=>{const r=ref(sel);return `﴿${Q.t[sel-1]}﴾ [سورة ${r.S[0]}: ${ar(r.n)}]`};
$('aCopy').onclick=async()=>{const t=full();try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove()}toast('تم نسخ الآية');closeAct()};
$('aShare').onclick=()=>{navigator.share?navigator.share({text:full()}).catch(()=>{}):$('aCopy').click()};
$('aClose').onclick=closeAct;

// sheets
const open=id=>{$(id).hidden=false},shut=()=>document.querySelectorAll('.sheet').forEach(s=>s.hidden=true);
document.querySelectorAll('.x').forEach(b=>b.onclick=shut);
$('bSrch').onclick=()=>{open('sSrch');$('q').focus()};
$('bIdx').onclick=()=>{buildIdx();open('sIdx')};
function buildIdx(){
 $('bms').innerHTML=bms.length?`<div class="g">${[...bms].sort((a,b)=>a-b).map(p=>`<button data-p="${p}">صفحة ${ar(p)}</button>`).join('')}</div>`:'<p class="cnt">لا توجد مواضع محفوظة. استخدم زر «حفظ الموضع».</p>';
 $('juz').innerHTML=`<div class="g">${Array.from({length:30},(_,i)=>`<button data-p="${pgOf(Q.j[i+1])}">الجزء ${ar(i+1)}</button>`).join('')}</div>`;
 $('sur').innerHTML=Q.s.map((s,i)=>`<button class="s" data-p="${pgOf(s[3])}"><span>${ar(i+1)}. سورة ${s[0]}</span><small>${s[2]?'مكية':'مدنية'} · ${ar(s[1])} آية · ص ${ar(pgOf(s[3]))}</small></button>`).join('');
}
$('sIdx').onclick=e=>{const b=e.target.closest('[data-p]');if(b){shut();show(+b.dataset.p)}};
$('go').onsubmit=e=>{e.preventDefault();const v=+$('goN').value;if(v>=1&&v<=604){shut();show(v)}else toast('اكتب رقماً من ١ إلى ٦٠٤')};

// search
const norm=s=>s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ا/g,'');
let N=null,hits=[],shown=0,toks=[];
function mark(t){return t.split(' ').map(w=>{const n=norm(w);return n&&toks.some(k=>n.includes(k))?`<mark>${w}</mark>`:w}).join(' ')}
function more(){
 const el=$('res');el.querySelector('.more')?.remove();let h='',last=-1;
 for(const a of hits.slice(shown,shown+200)){const si=sOf[a],r=ref(a);
  if(si!==last){const k=hits.filter(x=>sOf[x]===si).length;h+=`<div class="rg">سورة ${r.S[0]} — ${ar(k)} ${k>10?'آية':k>2?'آيات':'آية'}</div>`;last=si}
  h+=`<div class="r" data-a="${a}"><div class="t">${mark(Q.t[a-1])} ﴿${ar(r.n)}﴾</div><div class="m">سورة ${r.S[0]} · الآية ${ar(r.n)} · صفحة ${ar(pgOf(a))}</div></div>`}
 el.insertAdjacentHTML('beforeend',h);shown=Math.min(hits.length,shown+200);
 if(shown<hits.length)el.insertAdjacentHTML('beforeend',`<button class="more">عرض المزيد (${ar(hits.length-shown)})</button>`)}
$('sf').onsubmit=e=>{e.preventDefault();const k=norm($('q').value.trim());if(!k){return}
 if(!N)N=Q.t.map(norm);toks=k.split(/\s+/).filter(Boolean);
 hits=[];for(let i=0;i<N.length;i++)if(N[i].includes(k.replace(/\s+/g,' ')) )hits.push(i+1);
 if(!hits.length&&toks.length>1)for(let i=0;i<N.length;i++)if(toks.every(t=>N[i].includes(t)))hits.push(i+1);
 const ss=new Set(hits.map(a=>sOf[a]));shown=0;$('q').blur();
 $('res').innerHTML=hits.length?`<p class="cnt">وُجدت الكلمة في ${ar(hits.length)} آية، في ${ar(ss.size)} سورة</p>`:'<p class="cnt">لا توجد نتائج. جرّب كلمة أخرى أو كتابة أبسط.</p>';
 if(hits.length)more()};
$('res').onclick=e=>{if(e.target.closest('.more')){more();return}const r=e.target.closest('.r');if(r){const a=+r.dataset.a;shut();show(pgOf(a),a)}};

// cover -> last page
function enter(){const c=$('cover');if(c&&!c.classList.contains('out')){c.classList.add('out');$('app').hidden=false;show(cur);setTimeout(()=>c.remove(),700)}}
document.fonts.load('700 20px Text').then(()=>document.fonts.load('700 20px Head')).catch(()=>{}).then(()=>setTimeout(enter,2200));
$('cover').onclick=enter;
try{if('serviceWorker' in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register('sw.js')}catch(e){}
})();
