
'use strict';
const $=s=>document.getElementById(s),money=n=>(n/100).toLocaleString('en-US',{style:'currency',currency:'USD'}),cents=v=>Math.round(Number(v)*100);
const escapeHTML=s=>String(s).replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));
const paths={
plus:'M12 5v14M5 12h14',close:'M6 6l12 12M6 18 18 6',tour:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15.6 8.4 13 13l-4.6 2.6L11 11z',
paw:'M6 8a1.7 2.4 -25 1 1-3 1.5A1.7 2.4 -25 1 1 6 8M21 9.5a1.7 2.4 25 1 1-3-1.5 1.7 2.4 25 1 1 3 1.5M11 5a1.6 2.5 0 1 1-3.2 0A1.6 2.5 0 1 1 11 5M16.2 5A1.6 2.5 0 1 1 13 5a1.6 2.5 0 1 1 3.2 0M6 16c1-1 3-5 6-5s5 4 6 5c2 3 0 6-3 5q-3-1.5-6 0c-3 1-5-2-3-5z',
game:'M8 6h8q4 0 5 6l1 5c0 3-3 4-5 1l-2-2H9l-2 2c-2 3-5 2-5-1l1-5q1-6 5-6zM6 11h4m-2-2v4m7-1h.3m2-2h.3',
coffee:'M3 8h14v7q0 6-7 6t-7-6zM17 9h2a3 3 0 1 1 0 6h-2M6 5V3m4 2V2m4 3V3',
desktop:'M4 4h16q2 0 2 2v10H2V6q0-2 2-2zM12 16v4m-5 0h10',
sound:'M4 9h4l5-4v14l-5-4H4zM16 9q3 3 0 6m3-9q6 6 0 12',mute:'M3 9h4l5-4v14l-5-4H3zM16 10l5 5m-5 0 5-5',
shrink:'M10 3v7H3m11 11v-7h7M4 4l6 6m4 4 6 6',expand:'M3 10V3h7m11 11v7h-7M4 4l6 6m4 4 6 6',
play:'M6 4v16l13-8z',idea:'M9 17h6q0-2.5 2-4.5a7 7 0 1 0-10 0Q9 14.5 9 17zM10 21h4',
check:'M4 12l5 5L20 6',tag:'M3 3h9l10 10-9 9L3 12zM8 8h.4',
cart:'M2 4h3l3 12h11l3-9H6M10 20h.5m7 0h.5',receipt:'M5 2l3 2 4-2 4 2 3-2v20l-3-2-4 2-4-2-3 2zM9 9h6m-6 5h4',
moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z'};
function icon(k){return '<svg aria-hidden="true" class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
for(const n of ['guide','aloBox']) $(n).append($('bot').content.cloneNode(true));
const offer=(shop,price,shipping=0,discount=0,code='',skip='')=>({shop,price,shipping,discount,code,skip,total:price+shipping-discount});
const samples=()=>[
{tab:'Dog food',ico:'paw',product:'Harbor Hound',variant:'Salmon & rice · 30 lb bag',rule:'Exact recipe and size · One-time purchase',paid:6499,target:5500,freq:0,unit:30,u:'lb',basis:'Last price paid',
offers:[offer('Paw Pantry',5999,0,1000,'BAG10'),offer('Pet Corner',4599,0,0,'','First autoship order only'),offer('Bark Market',3999,0,0,'','Chicken recipe'),offer('Pet Supply Co.',2799,0,0,'','15 lb bag · $1.87/lb')]},
{tab:'PlayStation 5',ico:'game',product:'PlayStation 5 Slim',variant:'Disc edition · 1 TB',rule:'New only · Console with controller · No digital edition',paid:47999,target:39900,freq:2,unit:1,basis:'Reference price',
offers:[offer('Level Up',39900),offer('Pixel Depot',38999,1499),offer('Game District',34900,0,0,'','Digital edition'),offer('Console Club',32900,0,0,'','Refurbished console')]},
{tab:'Coffee',ico:'coffee',product:'Summit Coffee',variant:'Medium roast · 60 pods',rule:'Exact roast and pack size · No memberships',paid:3299,target:2400,freq:1,unit:60,u:'pod',basis:'Last price paid',
offers:[offer('Roast House',2799,0,300,'CUP3'),offer('Coffee Corner',2199,499),offer('Market Square',1999,0,0,'','Paid membership required'),offer('Bean Store',1599,0,0,'','30 pods · $0.53/pod')]}];
const dlg=$('dlg');
function show(sup,title,markup){
$('dSup').textContent=sup;$('dTitle').textContent=title;$('detail').innerHTML=markup;
if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
const first=$('detail').querySelector('input,select,button'); if(first)first.focus()
}
function ok(){return '<div class="actions"><button type="button" class="primary" id="done">Done</button></div>'}
$('close').onclick=()=>dlg.close();
$('detail').addEventListener('click',e=>{if(e.target.id==='done')dlg.close()});
const moneyField=(id,label,v='')=>'<label>'+label+' ($)<input type="number" step=".01" max="999999" required min="'+(['cost','prior','limit'].includes(id)?'.01':'0')+'" id="'+id+'" value="'+v+'"></label>';
const field=(id,label,placeholder)=>'<label>'+label+'<input id="'+id+'" maxlength="52" required pattern=".*\\S.*" placeholder="'+placeholder+'"></label>';
const submit=t=>'<div class="actions"><button class="primary" type="submit">'+t+'</button></div></form>';
function onSubmit(f){$('entry').onsubmit=e=>{e.preventDefault();f()}}
function tool(id,label,ic){$(id).title=label;$(id).setAttribute('aria-label',label);$(id).innerHTML=icon(ic)}
$('sound').onclick=()=>{muted=!muted;db.muted=muted;save();tool('sound',muted?'Enable sound':'Mute sound',muted?'mute':'sound')};
function compact(val){$('widget').classList.toggle('compact',val);tool('min',val?'Expand widget':'Compact view',val?'expand':'shrink')}
$('min').onclick=()=>compact(!$('widget').classList.contains('compact'));
function chime(){
if(muted||!window.AudioContext)return;
try{
const c=soundContext??=new AudioContext();c.resume().catch(()=>{});
[523.25,659.25,783.99,1046.5].forEach((f,i)=>{
const tick=c.currentTime+.015+i*.11,o=c.createOscillator(),g=c.createGain();o.frequency.value=f;
g.gain.setValueAtTime(.0001,tick);g.gain.exponentialRampToValueAtTime(.063,tick+.018);g.gain.exponentialRampToValueAtTime(.0001,tick+.45);o.connect(g);g.connect(c.destination);o.start(tick);o.stop(tick+.46)
})
}catch{}
}
function stopParty(){
clearTimeout(partyTimer);cancelAnimationFrame(frame);$('widget').classList.remove('party');
const c=$('fx');c.getContext('2d').clearRect(0,0,c.width,c.height)
}
function fireworks(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const cv=$('fx'),ctx=cv.getContext('2d'),w=cv.clientWidth,h=cv.clientHeight;cv.width=w*2;cv.height=h*2;ctx.scale(2,2);
const sparks=[],start=performance.now();
[[.8,.18,0],[.18,.38,240],[.62,.32,530],[.22,.17,845],[.85,.4,1210],[.45,.2,1550]].forEach(([x,y,delay],b)=>{
for(let k=0;k<34;k++){
const a=k/34*Math.PI*2,spd=30+Math.random()*66;
sparks.push({x:x*w,y:y*h,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,t:delay,hue:['#50f8da','#ffd37c','#a4bcff','#ff87b1','#87edff'][(k+b)%5]})
}});
function draw(now){
const ms=now-start;ctx.clearRect(0,0,w,h);
for(const p of sparks){const t=(ms-p.t)/870;if(t<0||t>=1)continue;
const r=1-(1-t)**3;ctx.beginPath();ctx.lineWidth=2.2;ctx.lineCap='round';ctx.strokeStyle=p.hue;ctx.globalAlpha=(1-t)**1.45;
ctx.moveTo(p.x+p.vx*r,p.y+p.vy*r+47*t*t);ctx.lineTo(p.x+p.vx*(r-.1),p.y+p.vy*(r-.1)+41*t*t);ctx.stroke()}
if(ms<2460)frame=requestAnimationFrame(draw)
}frame=requestAnimationFrame(draw)
}

const esc=escapeHTML, api=window.desktop, K='tnet-coupon-1', labels=['My monitors','For you','Sources','Receipts','Savings'];
const storage=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch{return {}}};
const db={monitors:[],sites:feeds.map(s=>({...s,freq:0,at:'09:00'})),ledger:[],likes:[],muted:false,hidden:[],...storage()};
let list=db.monitors, index=0,muted=!!db.muted,partyTimer,frame,soundContext,good=true,winner=null,practice=false,step=-1,page=0,pinned=false,scanning=false,notices=0;
const current=()=>list[index];
function save(){if(practice)return;try{localStorage.setItem(K,JSON.stringify(db));$('state').textContent='Saved on this device'}catch{note('Local storage is full. Remove unused feeds before continuing.')}}
const when=t=>new Date(t).toLocaleString([], {month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
function note(t){$('notice').hidden=false;$('notice').textContent=t;clearTimeout(notices);notices=setTimeout(()=>$('notice').hidden=true,6500)}
const button=(id,t,style='link')=>'<button class="'+style+'" id="'+id+'">'+t+'</button>';
const tip=s=>'<div class="banner">'+s+'</div>';
const fixed=(n)=>(n/100).toFixed(2);
const frequency=(n,t)=>['Daily at '+(t||'09:00'),'Every 8 hours','Hourly'][n];
function rate(n=0,t='09:00'){return '<div class="pair"><label>Frequency<select id="rate">'+['Daily','3 times a day','Hourly'].map((v,i)=>'<option '+(n===i?'selected':'')+'>'+v+'</option>').join('')+'</select></label><label>Start time¹<input required id="at" type="time" value="'+t+'"></label></div><small>¹ Local time for daily and three checks a day. Hourly begins immediately.</small>'}
function confirmAction(title,desc,action,fn){
 show('Review',title,'<p>'+esc(desc)+'</p><div class="actions">'+button('cancel','Cancel','neutral')+button('approve',action,'primary')+'</div>');
 $('cancel').onclick=()=>dlg.close();$('approve').onclick=()=>{dlg.close();fn()}
}
function go(url){
 const u=Engine.url(url);if(!u)return note('A public HTTPS link is required.');
 if(api)api.open(u).then(ok=>{if(!ok)note('Could not open this address. Check your connection.')});
 else window.open(u,'_blank','noopener,noreferrer')
}
function route(p){
 page=p;$('monitors').hidden=!!p;$('custom').hidden=!p;
 $('bar').innerHTML=labels.map((l,i)=>'<button data-p="'+i+'" aria-pressed="'+(i===p)+'">'+l+'</button>').join('')+'<span class="right">'+(practice?'Practice · sample data':api?'Local · USD':'Browser preview')+'</span>';
 $('practice').textContent=practice?'Exit practice':'Practice';
 $('play').hidden=!practice&&!current();
 $('add').innerHTML=icon('plus')+'Add monitor';
 if(p===1)discover();if(p===2)sources();if(p===3)receipts();if(p===4)savings();
 choose(index)
}
$('bar').onclick=e=>{if(e.target.dataset.p!=null){stopTour();route(+e.target.dataset.p)}};
function choose(i){
 index=Math.max(0,Math.min(i,list.length-1));const m=current();
 $('tabs').innerHTML=list.map((r,j)=>'<button data-i="'+j+'" aria-pressed="'+(j===index)+'">'+icon(r.ico||'tag')+esc(r.tab)+'</button>').join('');
 $('details').hidden=!!(!m);$('empty').hidden=!!m;
 $('empty').innerHTML='<div class="welcome"><h2>What should I watch?</h2><p>Choose a product, add its size or model and tell me the price that would get your attention.</p>'+button('create','Create my first monitor','primary')+button('demo','Try the dog food example','neutral')+'</div>';
 $('create').onclick=()=>editor();$('demo').onclick=()=>sandbox(true);
 if(m){
 $('prod').textContent=m.product+(m.variant?' · '+m.variant:'');$('rule').textContent=m.rule;
 $('paid').value=fixed(m.paid);$('target').value=fixed(m.target);$('lastText').textContent=m.basis;
 $('freq').options[0].text=frequency(0,m.at);$('freq').selectedIndex=m.freq;
 $('editors').innerHTML=button('edit','Edit rules')+button('pause',m.paused?'Resume':'Pause')+button('remove','Remove')+(practice?'':button('refresh','Check now'));
 $('edit').onclick=()=>editor(m);$('pause').onclick=()=>{m.paused=!m.paused;m.next=0;save();choose(index)};
 $('remove').onclick=()=>confirmAction('Remove this monitor?',m.product+' and its offers will be removed. Saved purchases stay in your ledger.','Remove',()=>{list.splice(index,1);save();route(0)});
 if(!practice)$('refresh').onclick=()=>scan(true);
 $('offerAdd').innerHTML=icon('plus')+(practice?'Try an offer':'Add offer');
 }
 render()
}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)choose(+b.dataset.i)};
$('jump').onclick=()=>$('widget').scrollIntoView({block:'start'});
for(const id of ['paid','target','freq'])$(id).oninput=()=>{
 const m=current();if(!m)return;
 if($('paid').validity.valid&&$('target').validity.valid){
 m.paid=cents($('paid').value);m.target=cents($('target').value);m.freq=$('freq').selectedIndex;m.next=0;m.seen='';save()
 }
 render()
};
function valid(o){return !(o.stamp&&Date.now()-o.stamp>86400000)&&!(Date.parse(o.until)+86400000<Date.now())}
const active=m=>[...m.offers,...(m.found||[])].filter(valid).sort((a,b)=>Number(!!a.skip)-Number(!!b.skip)||(a.total??Infinity)-(b.total??Infinity));
function render(){
 stopParty();const m=current();
 good=!m||($('paid').validity.valid&&$('target').validity.valid);
 $('invalid').hidden=good;
 const rows=m?active(m):[];
 winner=good?rows.find(o=>Engine.qualify(m,o)):null;
 const best=rows.find(o=>!o.skip);
 $('count').textContent=(practice?'Sample offers':'Offers')+' ('+rows.length+')';
 $('offers').innerHTML=rows.slice(0,30).map((o,i)=>{
 const why=o.skip||(!good?'Invalid limit':m.paused?'Paused':o.total>=m.paid?'At or over baseline':o.total>m.target?money(o.total-m.target)+' over target':o===winner?'Best eligible price':'Qualifies');
 const info=o.skip||[money(o.price),o.discount?'− '+money(o.discount)+' coupon':'',o.shipping?'+ '+money(o.shipping)+' shipping':'· Free shipping'].filter(Boolean).join(' ');
 return '<button data-offer="'+i+'" class="offer '+(o===winner?'yes':'')+'"><span class="symbol">'+icon(o===winner?'check':o.skip?'close':'tag')+'</span><span class="text"><strong>'+esc(o.shop)+'</strong><small>'+esc(info)+'</small></span><span class="amt">'+(o.total!=null?money(o.total):o.price!=null?money(o.price)+'*':'Review')+'<small>'+(o.skip?'Check details':why)+'</small></span></button>'
 }).join('')||'<p class="sub">No current offers. Add a price manually or check your sources. Only listings with all required words appear here.</p>';
 $('offers').onclick=e=>{const b=e.target.closest('[data-offer]');if(b)inspect(m,rows[+b.dataset.offer])};
 $('hit').textContent=winner?(practice?'Sample match · save':'Target met · save'):!m?'Hi, I’m ALO':!good?'Check prices':m.paused?'Paused':'Price watch';
 $('saving').textContent=winner?money(m.paid-winner.total):!m?'Ready':!good||m.paused?'On hold':best?'Hold off':'Watching';
 $('saving').classList.toggle('long',$('saving').textContent.length>9);
 $('remark').textContent=winner?'Your price was '+money(m.paid)+'. This offer is '+money(winner.total)+'.':!m?'Tell me what you buy and how much you pay.':m.paused?'Resume to get new alerts.':!good?'Enter valid amounts.':'I’ll only celebrate when the delivered price meets your rules.';
 $('schedule').textContent=m?(practice?'Sample · ':m.paused?'Paused · ':'')+frequency(m.freq,m.at):'Local assistant · No API key';
 const o=winner||best;
 const extra=o?(o.code?'Code '+esc(o.code):'No code needed'):'';
 $('deal').innerHTML='<div class="ticketTop"><div class="eyebrow">'+(o?esc(o.shop):'ALO · Coupon Finder')+'</div><h3>'+esc(m?.product||'Beat my receipt')+'</h3><small>'+esc(m?.variant||(!m?'Start with an item or a receipt.':'All required words'))+'</small>'+(m?'<div class="priceRow"><span class="price">'+(o?money(o.total):'≤ '+money(m.target))+'</span>'+(extra?'<span class="code">'+extra+'</span>':'')+'</div><small>'+(o?(m.unit>1?money(Math.round(o.total/m.unit))+'/'+m.u+' · ':'')+(o.shipping?'Shipping included':'Free shipping')+' · Before tax':rows.length?'Check shipping and conditions':'Waiting for a priced match')+'</small>':'')+'</div><div class="bottom">'+button('review',icon(winner?'cart':'receipt')+(winner?(practice?'Preview cart':'Review deal'):!m?'Create a monitor':'Review rules'),'primary')+'</div>';
 $('review').onclick=()=>!m?editor():winner?inspect(m,winner):editor(m);
 $('play').hidden=!m;$('play').innerHTML=icon('play')+(winner?'Play alert again':'Test alert sound');
 $('hint').textContent=practice?'Practice mode uses fictional offers. Ask ALO “Set target to $49” or try “Why this deal?”':'Local ALO understands “Add dog food”, “Set target to $49”, “Scan now”, “Why?” and “Tour”.'
}
function inspect(m,o){
 const line=(k,v)=>'<div class="between"><span>'+k+'</span><b>'+v+'</b></div>';
 show((practice?'Practice · ':'')+o.shop,'Review the offer','<h3>'+esc(o.title||m.product)+'</h3><small>'+esc(m.variant)+'</small><div class="receipt">'+line('Item',o.price==null?'Check listing':money(o.price))+line('Shipping',o.shipping==null?'Unknown':money(o.shipping))+(o.discount?line('Coupon','−'+money(o.discount)):'')+line('Before tax',o.total==null?'Unconfirmed':money(o.total))+'</div>'+tip(o.skip?esc(o.skip):'Compared with '+money(m.paid)+' you '+(o.total<=m.paid?'save '+money(m.paid-o.total):'pay '+money(o.total-m.paid)+' more')+'.')+(o.code?'<p>Code <b>'+esc(o.code)+'</b> '+button('copy','Copy')+'</p>':'')+'<p class="fine">'+(practice?'Sample only. No purchase is made.':'Verify size, stock, shipping, conditions and coupon at the store. You control checkout.')+'</p><div class="actions">'+(o.link?button('visit','Open store ↗','primary'):'')+(!practice&&!o.skip&&o.total!=null?button('bought','Log purchase','neutral'):'')+(m.offers.includes(o)?button('drop','Remove'):'')+button('done','Close')+'</div>');
 if($('visit'))$('visit').onclick=()=>go(o.link);
 if($('copy'))$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(o.code);$('copy').textContent='Copied'}catch{$('copy').textContent='Select code above'}};
 if($('drop'))$('drop').onclick=()=>{m.offers.splice(m.offers.indexOf(o),1);dlg.close();save();render()};
 if($('bought'))$('bought').onclick=()=>{
 show('Your receipt','Confirm the final price','<form id="entry"><p>'+esc(m.product)+' · Reference '+money(m.paid)+'</p>'+moneyField('actual','Paid before tax, with shipping',fixed(o.total))+submit('Save and pause monitor'));
 onSubmit(()=>{db.ledger.unshift({item:m.product,when:Date.now(),paid:cents($('actual').value),base:m.paid});m.paused=true;dlg.close();save();route(4)})
 }
}
function editor(old=null,seed='',prior=0){
 const m=old||{};
 show('ALO · 1 of 2','What should I look for?','<form id="entry">'+field('name','Product or brand','E.g. Harbor Hound')+'<label>Required flavor, size or model<input id="variant" maxlength="80" placeholder="Salmon rice 30 lb"></label><label>Exclude any of these words<input id="exclude" maxlength="100" placeholder="Chicken, trial, used"></label><p class="fine">I match every word in the product and variant. Add a model number for precision.</p>'+submit('Set the price →'));
 $('name').maxLength=90;$('name').value=m.product||seed;$('variant').value=m.variant||'';$('exclude').value=m.exclude||'';
 onSubmit(()=>{
 const product=$('name').value.trim(),variant=$('variant').value.trim(),exclude=$('exclude').value.trim();
 if(!Engine.tokens(product).length){$('name').focus();return}
 const paid=m.paid||prior;
 show('ALO · 2 of 2','What price should I beat?','<p>'+esc(product+' '+variant)+'</p><form id="entry"><div class="pair">'+moneyField('prior','Last price',paid?fixed(paid):'')+moneyField('limit','Alert at or below',m.target?fixed(m.target):prior?fixed(Math.max(1,Math.round(prior*.9))):'')+'</div>'+rate(m.freq,m.at)+'<p class="fine">'+(practice?'Practice changes stay separate.':'Matching runs on the source results available at check time. Set source schedules separately.')+'</p>'+submit(old?'Save changes':'Create monitor'));
 onSubmit(()=>{
 const changed=old&&(old.product!==product||old.variant!==variant||old.exclude!==exclude);
 const row={...m,product,tab:product.slice(0,24),variant,exclude,rule:exclude?'Exclude · '+exclude:'All words required',paid:cents($('prior').value),target:cents($('limit').value),at:$('at').value,freq:$('rate').selectedIndex,basis:'Last price paid',next:0,found:[],offers:changed?[]:m.offers||[],seen:''};
 const commit=()=>{if(old)Object.assign(old,row);else index=list.push(row)-1;dlg.close();save();route(0);if(!practice){matchAll(true);render()}};
 if(changed&&old.offers.length)confirmAction('Change the product?','Previous manual prices will be cleared.','Change item',commit);else commit()
 })
 })
}
$('add').onclick=()=>editor();
$('offerAdd').onclick=()=>{
 const m=current();
 show('ALO · Compare','Try a store price','<form id="entry">'+field('shop','Store','Pet shop')+moneyField('cost','Item price')+'<div class="pair">'+moneyField('shipping','Shipping','0')+moneyField('discount','Coupon','0')+'</div><label>Code (optional)<input id="coupon" maxlength="40"></label><label>Store link (optional)<input id="link" type="url" pattern="https://.+" maxlength="1500"></label><label>Eligibility<select id="elig"><option value="">Exact item • eligible</option><option>Different size or model</option><option>Membership required</option><option>Out of stock</option></select></label><small id="warn"></small>'+submit('Compare offer'));
 onSubmit(()=>{
 const a=cents($('cost').value),b=cents($('shipping').value),c=cents($('discount').value);
 if(c>a){$('warn').textContent='Coupon exceeds price.';return}
 const o={...offer($('shop').value.trim(),a,b,c,$('coupon').value.trim(),$('elig').value),link:Engine.url($('link').value),stamp:Date.now()};
 m.offers.push(o);dlg.close();save();render();if(winner===o){m.seen=[o.link||o.shop,o.total,o.code].join('|');save();celebrate()}
 })
};

function allDeals(){
 const out=[],links=new Set();
 for(const site of db.sites.filter(s=>!s.paused&&!s.error&&Date.now()-s.last<=86400000)){
 for(const o of site.rows||[])if(valid(o)&&!links.has(o.link)){links.add(o.link);out.push(o)}
 }
 return out
}
function matchAll(force=false,notify=true){
 if(practice)return;
 const now=Date.now(),deals=allDeals(),hits=[];
 for(const m of db.monitors){
  if(m.paused||(!force&&m.next>now))continue;
  m.next=Engine.next(m.freq,m.at,now);m.last=now;
  m.found=deals.filter(o=>Engine.matches(m,o.title)).sort((a,b)=>Number(!!a.skip)-Number(!!b.skip)||(a.total??Infinity)-(b.total??Infinity)).slice(0,50);
  const top=active(m).find(o=>Engine.qualify(m,o));
  const key=top?[top.link||top.shop,top.total,top.code].join('|'):'';
  if(key&&key!==m.seen&&notify)hits.push({m,top});
  if(notify)m.seen=key
 }
 save();
 if(hits.length){
 const {m,top}=hits[0];const msg=m.product+' · '+money(top.total)+' before tax'+(hits.length>1?' and '+(hits.length-1)+' more matches':'');
 if(!dlg.open&&page===0&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){choose(list.indexOf(m));celebrate()}else chime()
 api?.ping('ALO found a deal',msg,true);note(msg)
 }
}
async function scan(force=false,one=null){
 if(practice||scanning)return;
 if(!api){if(force)note('Automatic checks run in the desktop app.');return}
 scanning=true;
 try{
 const due=db.sites.filter(s=>!s.paused&&(one?s===one:force||!(s.next>Date.now())));
 if(force)note('Checking '+due.length+' sources…');
 for(let n=0;n<due.length;n+=3)await Promise.all(due.slice(n,n+3).map(async s=>{
  try{
   const r=await api.read(s.url);if(r.error)throw Error(r.error);
   const rows=Engine.source(r.body,s);s.last=Date.now();s.rows=rows.map(o=>({...o,stamp:s.last}));s.error='';
  }catch(e){s.error=e.message;s.rows=[]}
  s.checked=Date.now();s.next=Engine.next(s.freq,s.at)
 }));
 const need=force||db.monitors.some(m=>!m.paused&&!(m.next>Date.now()));
 if(practice){return}
 matchAll(force);
 if(!dlg.open&&(due.length||need)){
  if(page===0&&document.activeElement.tagName!=='INPUT')render();
  if((page===1||page===2)&&!['query','find'].includes(document.activeElement.id))route(page)
 }
 if(force)note(due.length+' checked · '+due.filter(s=>s.error).length+' errors · '+allDeals().length+' current listings')
 }finally{scanning=false}
}
function sources(){
 const sites=practice?feeds:db.sites;
 $('custom').innerHTML='<div class="between"><h1>Coupon sources</h1>'+button('newSite','+ Add site','primary')+'</div><p class="sub">'+sites.length+' scheduled sources · '+directory.length+' directory links. Only enabled sources check automatically.</p><div class="tools">'+button('scan','Check now')+button('dir','Browse directory ↓')+'</div><div id="siteList"></div><hr class="divider"><h2>Open a site</h2><p class="sub">Manual links only. Set native search alerts on Craigslist and Facebook Marketplace where available.</p><input id="find" placeholder="Find a store or category" aria-label="Search directory"><div id="dirs"></div>';
 $('siteList').innerHTML=sites.map((s,i)=>'<div class="offer"><div class="text"><b>'+esc(s.name)+'</b><small>'+esc(frequency(s.freq||0,s.at))+' · '+(s.paused?'Paused':practice?'Preview':s.error?'Check failed':s.last?s.rows.length+' listings · '+when(s.last):'Not checked')+'</small><small class="error">'+esc(s.error||'')+'</small></div>'+button('manage'+i,'Manage')+'</div>').join('');
 function links(){
 const t=$('find').value.toLowerCase();
 $('dirs').innerHTML=directory.map((d,i)=>(d.category+' '+d.host).toLowerCase().includes(t)?button('dest'+i,esc(d.host),'outline'):'').join('')||'No sites found.';
 directory.forEach((d,i)=>{if($('dest'+i))$('dest'+i).onclick=()=>go(d.url)})
 }
 $('find').oninput=links;links();
 $('dir').onclick=()=>{$('find').focus();$('find').scrollIntoView({block:'center'})};
 $('scan').onclick=()=>practice?note('Exit practice to check sources.'):scan(true);
 $('newSite').onclick=()=>siteEditor();
 sites.forEach((s,i)=>$('manage'+i).onclick=()=>siteEditor(s))
}
function siteEditor(s){
 const old=s||{};
 show('ALO · Sources',s?'Manage source':'Add a coupon site','<form id="entry">'+field('feedName','Name','Favorite store')+'<label>Public HTTPS address<input required type="url" id="url" pattern="https://.+" maxlength="1500" placeholder="https://…"></label>'+rate(old.freq,old.at)+'<label class="check"><input type="checkbox" id="enabled"> Enable scheduled checks</label><p class="fine">Use authorized RSS, Atom, USD deal JSON or a public page with USD Product data. No sign-ins or private links. Some sites require manual visits.</p><small id="checkURL"></small>'+submit(practice?'Preview only':'Save source')+(s?'<div class="tools">'+button('visit','Open ↗')+button('probe','Check now')+button('delete','Remove')+'</div>':''));
 $('feedName').value=old.name||'';$('url').value=old.url||'';$('enabled').checked=!old.paused;
 if(s){
 $('visit').onclick=()=>go(s.url);
 $('probe').onclick=()=>{dlg.close();if(practice||s.paused)note('Enable this source outside practice to check it.');else scan(true,s)};
 $('delete').onclick=()=>{if(practice)return dlg.close();confirmAction('Remove source?',s.name,'Remove',()=>{db.sites=db.sites.filter(x=>x!==s);matchAll(true,false);route(2)})}
 }
 onSubmit(()=>{
 if(practice){dlg.close();note('Exit practice to save sources.');return}
 const url=Engine.url($('url').value.trim());
 if(!url||db.sites.some(x=>x!==old&&Engine.url(x.url)===url)){$('checkURL').textContent='Enter a unique HTTPS address.';return}
 if(old.url!==url){delete old.kind;old.rows=[];old.last=0;old.error=''}
 Object.assign(old,{url,name:$('feedName').value.trim(),at:$('at').value,paused:!$('enabled').checked,freq:$('rate').selectedIndex,next:0});
 if(!s)db.sites.unshift(old);dlg.close();matchAll(true,false);route(2);if(!old.paused)scan(true,old)
 })
}
function discover(){
 const sample=samples().flatMap(m=>m.offers.slice(0,1).map(o=>({...o,title:m.product+' · '+m.variant})));
 const rows=practice?sample:allDeals().filter(o=>!db.hidden.includes(o.link));
 const score=o=>list.some(m=>Engine.matches(m,o.title))?1000:Engine.tokens(o.title).filter(t=>db.likes.includes(t)).length*10+(o.code?3:0)+(o.total!=null?2:0);
 rows.sort((a,b)=>score(b)-score(a));
 $('custom').innerHTML='<div class="between"><h1>For you</h1>'+button('refreshDeals','Check now','primary')+'</div><p class="sub">Exact matches first, then words you like. Confirm prices and conditions at the store.</p><div class="tools">'+button('prefs','My interests')+'<small>'+rows.length+' listings</small></div><input id="query" aria-label="Filter listings" placeholder="Search deals or stores"><div id="results"></div>';
 $('refreshDeals').onclick=()=>practice?note('Practice uses fictional listings.'):scan(true);
 $('prefs').onclick=()=>{
 show('ALO · Personalize','What do you like?','<form id="entry"><p>Enter favorite brands, products and interests. These words stay on this device.</p><input id="words" aria-label="Interests" placeholder="Coffee, games, salmon" maxlength="750">'+submit('Save interests')+button('clearHidden','Show hidden deals again'));
 $('words').value=db.likes.join(', ');$('clearHidden').onclick=()=>{if(!practice){db.hidden=[];save()}dlg.close();discover()};
 onSubmit(()=>{if(!practice){db.likes=[...new Set(Engine.tokens($('words').value))];save()}dlg.close();discover()})
 };
 function filter(){
 const term=$('query').value.toLowerCase(),subset=rows.filter(o=>(o.title+' '+o.shop).toLowerCase().includes(term)).slice(0,80);
 $('results').innerHTML=subset.map((o,i)=>'<div class="offer"><div class="text"><small>'+esc(o.shop)+(o.code?' · Code '+esc(o.code):'')+'</small><b>'+esc(o.title)+'</b><small>'+(o.total!=null?money(o.total):o.price!=null?money(o.price)+' + shipping':'Visit for price')+(o.skip?' · '+esc(o.skip):'')+'</small><div class="tools">'+(o.link?button('open'+i,'Open ↗'):'')+button('watch'+i,'Monitor')+button('like'+i,'Like')+button('hide'+i,'Hide')+'</div></div></div>').join('')||tip(rows.length?'No matching deals.':'No current listings. Check Sources for the last check and any errors.');
 subset.forEach((o,i)=>{
 if(o.link)$('open'+i).onclick=()=>go(o.link);
 $('watch'+i).onclick=()=>editor(null,o.title.slice(0,88),o.total||o.price||0);
 $('like'+i).onclick=()=>{if(!practice){db.likes=[...new Set([...db.likes,...Engine.tokens(o.title).filter(w=>w.length>3)])].slice(-90);save()}$('like'+i).textContent='Liked ✓'};
 $('hide'+i).onclick=()=>{if(!practice){db.hidden=[...db.hidden,o.link].slice(-300);save()}rows.splice(rows.indexOf(o),1);filter()}
 })
 }
 $('query').oninput=filter;filter()
}
function receipts(){
 $('custom').innerHTML='<h1>Beat my receipt</h1><p class="sub">Paste item lines or open a text receipt. Put the amount at the end of each line. Review the items before adding monitors.</p><label>Text or CSV file<input id="file" type="file" accept=".txt,.csv"></label><textarea id="raw" rows="6" maxlength="30000" aria-label="Receipt lines" placeholder="Salmon dog food 30 lb    64.99&#10;Coffee pods 60 count    32.99"></textarea><div class="tools">'+button('read','Review items','primary')+button('sampleReceipt','Use example')+'</div><div id="parsed"></div><p class="fine">Raw receipt text stays on this screen. Only monitors you approve are saved. Exclude tax and multi-item totals.</p>';
 $('file').onchange=async()=>{const f=$('file').files[0];if(f&&f.size<=30000)$('raw').value=await f.text();else note('Use a text receipt under 30 KB.')};
 $('sampleReceipt').onclick=()=>{$('raw').value='Harbor Hound Salmon 30 lb    64.99\nSummit Coffee 60 pods   32.99\nSubtotal 97.98';$('read').click()};
 $('read').onclick=()=>{
 const items=Engine.receipt($('raw').value);
 $('parsed').innerHTML=items.map((o,i)=>'<div class="offer"><div class="text"><b>'+esc(o.product)+'</b><small>'+money(o.paid)+'</small></div>'+button('add'+i,'+ Monitor')+'</div>').join('')||tip('No items found. Try the example format.');
 items.forEach((o,i)=>$('add'+i).onclick=()=>editor(null,o.product,o.paid))
 }
}
function savings(){
 const a=practice?[{item:'Harbor Hound',base:6499,paid:4999,when:Date.now()}]:db.ledger;
 $('custom').innerHTML='<h1>My savings</h1><p class="sub">'+(practice?'Sample purchase':'Confirmed purchases only')+' · actual price compared with your baseline</p><div class="banner"><div class="big">'+money(a.reduce((n,o)=>n+o.base-o.paid,0))+'</div>'+a.length+' logged purchases</div>'+a.map((o,i)=>'<div class="offer"><div class="text"><b>'+esc(o.item)+'</b><small>'+when(o.when)+' · Paid '+money(o.paid)+'</small></div><b>'+money(o.base-o.paid)+'</b>'+(!practice?button('undo'+i,'Undo'):'')+'</div>').join('')+'<p class="sub">Use Log purchase when reviewing a qualifying deal. ALO pauses that monitor until you resume it.</p>';
 if(!practice)a.forEach((o,i)=>$('undo'+i).onclick=()=>confirmAction('Remove purchase?',o.item,'Remove',()=>{a.splice(i,1);save();savings()}))
}

function celebrate(){
 stopParty();void $('widget').offsetWidth;$('widget').classList.add('party');chime();fireworks();
 partyTimer=setTimeout(()=>$('widget').classList.remove('party'),2500)
}
$('play').onclick=celebrate;
function stopTour(){step=-1;$('coach').hidden=true}
function sandbox(on){
 stopTour();practice=on;index=0;list=on?samples():db.monitors;$('reply').hidden=true;
 if(!on){db.onboard=true;save();scan()}
 route(0)
}
$('practice').onclick=()=>sandbox(!practice);
function tour(i=0){
 if(dlg.open)dlg.close();
 if(!i)sandbox(true);
 const tasks=[
 ['Meet ALO','Try the sample monitor. Your saved deals won’t change.','Show the receipt',()=>{$('sampleReceipt').click()}],
 ['Pick an exact item','Size, model and exclusions keep near misses out.','Compare dog food',()=>choose(0)],
 ['Set your limit','What if the most you want to pay is $49?','Try $49',()=>{$('target').value='49.00';$('target').dispatchEvent(new Event('input'))}],
 ['Check the sources','Choose automatic feed checks or visit stores directly.','View schedules',()=>{$('manage0').click()}],
 ['Celebrate a match','See how a $10 coupon beats your last price by $15.','Play the alert',()=>celebrate()]
 ];
 step=i;route([3,0,0,2,0][i]);if(i===4){list=samples();choose(0)}
 const [title,copy,action,run]=tasks[i];$('coach').hidden=false;
 $('coach').innerHTML='<div class="flex"><div id="teacher"></div><div><b>Practice '+(i+1)+' / 5 · '+title+'</b><small>'+copy+'</small></div></div><div class="tools">'+button('task',action,'outline')+button('next',i===4?'Finish tour':'Next →','primary')+button('skip','Skip tour')+'</div>';
 $('teacher').append($('bot').content.cloneNode(true));
 $('task').onclick=run;$('next').onclick=()=>i===4?sandbox(false):tour(i+1);$('skip').onclick=()=>sandbox(false)
}
$('tour').onclick=()=>tour();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&step>=0&&!dlg.open)sandbox(false)});
$('help').onclick=()=>{
 show('TNet · Help','Coupon Finder 1.0','<p>Use an exact product name and price. Keep the desktop app open or minimized while the computer is awake. ALO uses local matching rules, without AI credits.</p><p>Check Sources for errors. Listings missing shipping or eligibility need your review.</p><div class="actions">'+button('guideTour','Take a tour','neutral')+button('helpURL','HELP ↗','primary')+'</div>'+button('docs','Read the GitHub guide ↗'));
 $('guideTour').onclick=()=>tour();$('helpURL').onclick=()=>go('https://www.transformaiton.net/tools/tnet-coupon-finder');$('docs').onclick=()=>go('https://github.com/transformaiton-ai/tnet-coupon-finder#readme')
};
$('update').onclick=async()=>{if(!api)return go('https://github.com/transformaiton-ai/tnet-coupon-finder');save();note(await api.update())};
function pin(on){pinned=on;document.body.classList.toggle('pinned',on);api?.size(on);window.scrollTo(0,0)}
$('pin').onclick=()=>{if(step>=0)stopTour();pin(true)};$('unpin').onclick=()=>pin(false);
$('chat').onsubmit=e=>{
 e.preventDefault();const text=$('ask').value.trim();$('ask').value='';const say=t=>{$('reply').hidden=false;$('reply').textContent=t};
 const m=current(),amt=text.match(/(?:target|limit|under|below|price)\D{0,12}(\d{1,6}(?:\.\d{1,2})?)(?![.\d])/i);
 if(/tour/i.test(text)){pin(false);tour();return}
 if(/^(add|watch|monitor|find)\b/i.test(text)){
 const s=text.replace(/^\w+\s*/,'').split(/ under | below /i)[0];
 editor(null,s==='monitor'?'':s);say('Review the size and price before saving.');return}
 if(amt&&m&&cents(amt[1])>0){
 const target=cents(amt[1]);confirmAction('Change this target?',m.product+' · '+money(m.target)+' → '+money(target),'Apply',()=>{m.target=target;m.next=0;m.seen='';save();route(0);say('I changed '+m.product+' to '+money(target)+'. '+(winner?'It qualifies.':'No eligible price yet.'))});return
 }
 if(/scan|check now/i.test(text)){if(practice)return say('Practice uses sample offers. Exit practice for a real check.');scan(true);say('See Sources for the status of each check.');return}
 if(/(open|show|go to).*(receip|source|saving|monitor|for you)/i.test(text)){pin(false);stopTour();route(/receip/i.test(text)?3:/source/i.test(text)?2:/saving/i.test(text)?4:/for you/i.test(text)?1:0);say('Opened '+labels[page]+'.');return}
 if(/(pause|resume)/i.test(text)&&m){m.paused=/pause/i.test(text);m.next=0;save();choose(index);say(m.product+(m.paused?' paused.':' resumed.'));return}
 if(/(explain|why|match|how much|best)/i.test(text)&&m){
 say(winner?winner.shop+' wins at '+money(winner.total)+' including shipping. That beats '+money(m.paid)+' and meets your '+money(m.target)+' target.':m.paused?'This monitor is paused.':'The offer must match every word, show shipping, beat '+money(m.paid)+' and cost at most '+money(m.target)+'. Open an offer to see why it missed.');return
 }
 say(['Add a monitor with size and price. Try “Add dog food” or “Set target to $49”.','Like offers to prioritize similar titles. Use Monitor to save one.','Enable permitted feeds, then choose a schedule. Directory links are manual.','Paste one product per line followed by a price like 34.99. Then choose Review items.','Log purchases after checkout to count the difference from your reference price.'][page]+' I understand local commands. Try “Tour”.')
};
if(muted)tool('sound','Enable sound','mute');
if(!db.onboard)tour();else{route(0);scan()}
setInterval(()=>scan(),60000);
