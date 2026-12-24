(() => {
const G=window.EgyptGuide;if(!G)return;
const ar=document.documentElement.lang==='ar', t=(en,eg)=>ar?eg:en;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const themes=[['Family discoveries','اكتشافات للعائلة','culture'],['Ancient wonders','عجائب الحضارة','history'],['Nature escapes','أحضان الطبيعة','nature'],['Photography','التصوير','photo'],['Hidden gems','كنوز غير مشهورة','hidden'],['Free ideas','أفكار مجانية','free']];
const main=document.querySelector('main'), places=document.querySelector('#places');
const hub=document.createElement('section');hub.id='inspiration';hub.className='section-box hub';
hub.innerHTML=`<div class="section-heading"><span class="eyebrow">𓂀 ${t('TRAVEL JOURNAL','دفتر السفر')}</span><h2>${t('Find your Egypt','اكتشف مصر بطريقتك')}</h2><p>${t('Explore curated ideas by interest, then open a destination for details.','اختار اهتمامك وافتح تفاصيل الوجهة.')}</p></div><div class="hub-themes"></div><div id="hub-results" aria-live="polite"></div>`;
places.before(hub);
const root=hub.querySelector('.hub-themes'), out=hub.querySelector('#hub-results');
const hidden=['saqqara','wadi-hitan','white-desert','pompey','unfinished-obelisk','edfu','kom-ombo'];
function show(k){root.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.key===k)));
let list=G.destinations.filter(p=>k==='photo'?(p.bestFor||[]).includes('photography')||p.category==='nature':k==='hidden'?hidden.includes(p.id):k==='free'?['memnon','khan','khan-el-khalili'].includes(p.id):k==='culture'?p.category==='culture':p.category===k);
if(k==='free') {out.innerHTML=`<p>${t('Free access is not verified. Check current fees before visiting.','لم يتم التحقق من مجانية الدخول. راجع الرسوم قبل الزيارة.')}</p>`;return;}
out.innerHTML=`<div class="hub-results-grid">${list.map(p=>`<button type="button" data-hub-id="${esc(p.id)}"><strong>${esc(ar?(window.AR?.[p.name]||p.name):p.name)}</strong><small>${esc(ar?(window.AR?.[p.governorate]||p.governorate):p.governorate)} →</small></button>`).join('')}</div>`;
}
themes.forEach(([en,eg,k])=>{const b=document.createElement('button');b.type='button';b.dataset.key=k;b.textContent=t(en,eg);b.onclick=()=>show(k);root.append(b);});
out.onclick=e=>{const b=e.target.closest('[data-hub-id]');if(b)G.openDetails(b.dataset.hubId);};show('history');
const saved=()=>{try{return JSON.parse(localStorage.getItem('seg-saved')||'[]')}catch{return []}};
const panel=document.createElement('section');panel.className='section-box hub';panel.id='saved';panel.innerHTML=`<div class="section-heading"><h2>${t('My saved places','أماكني المحفوظة')}</h2><p>${t('Saved on this device.','محفوظة على الجهاز ده.')}</p></div><div id="saved-list"></div>`;main.append(panel);
function render(){const el=panel.querySelector('#saved-list');const list=G.destinations.filter(p=>saved().includes(p.id));el.innerHTML=list.length?list.map(p=>`<button class="hub-save" data-id="${esc(p.id)}">${esc(ar?(window.AR?.[p.name]||p.name):p.name)}</button>`).join(' '):t('No saved places yet. Open a place and tap Save.','لسه مفيش أماكن محفوظة. افتح مكان واضغط حفظ.');}
panel.onclick=e=>{const b=e.target.closest('[data-id]');if(b)G.openDetails(b.dataset.id);};render();
const modal=document.querySelector('#detailsContent');new MutationObserver(()=>{if(!modal.querySelector('h2')||modal.querySelector('.hub-fav'))return;const title=modal.querySelector('h2').textContent;const p=G.destinations.find(x=>x.name===title);if(!p)return;const b=document.createElement('button');b.className='hub-fav';b.type='button';const label=()=>b.textContent=saved().includes(p.id)?t('Remove from saved','إزالة من المحفوظات'):t('Save place','حفظ المكان');label();b.onclick=()=>{let a=saved();a=a.includes(p.id)?a.filter(x=>x!==p.id):[...a,p.id];try{localStorage.setItem('seg-saved',JSON.stringify(a))}catch{}label();render();};modal.querySelector('h2').after(b);}).observe(modal,{childList:true,subtree:true});
document.querySelector('.nav-links')?.insertAdjacentHTML('beforeend',`<a href="#inspiration">${t('Inspiration','أفكار الرحلة')}</a><a href="#saved">${t('Saved','المحفوظات')}</a>`);
const tips=document.createElement('section');tips.className='section-box hub';tips.id='travel-tips';tips.innerHTML=`<div class="section-heading"><h2>${t('Before you travel','قبل السفر')}</h2></div><div class="hub-results-grid">${[[t('Entry & visas','الدخول والتأشيرات'),'https://visa2egypt.gov.eg/'],[t('Weather','الطقس'),'https://www.wunderground.com/'],[t('Egypt tourism information','معلومات السياحة المصرية'),'https://www.experienceegypt.eg/'],[t('Transport & maps','المواصلات والخرائط'),'https://www.google.com/maps'],[t('Explore events','الفعاليات'),'https://www.google.com/search?q=events+in+Egypt'],[t('Official monuments','الآثار الرسمية'),'https://egymonuments.gov.eg/']].map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n} ↗</a>`).join('')}</div>`;panel.before(tips);
})();
