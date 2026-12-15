'use strict';
// Pure comparison, schedule and deal parsing functions. Currency stays in cents.
const Engine=(()=>{
const norm=s=>String(s||'').toLowerCase().replace(/(\d)([a-z])/g,'$1 $2').replace(/[^a-z0-9.]+/g,' ').trim().replace(/\.(?!\d)/g,'').replace(/\s+/g,' ');
const tokens=s=>norm(s).split(' ').filter(t=>t&&!['and','the','of','with'].includes(t));
function matches(m,t){
 const words=new Set(tokens(t));
 const must=tokens(m.product+' '+m.variant);
 return must.length>0 && must.every(w=>words.has(w))&&!tokens(m.exclude).some(w=>words.has(w));
}
function qualify(m,o){return !m.paused&&!o.skip&&Number.isInteger(o.total)&&o.total>=0&&o.total<m.paid&&o.total<=m.target}
function next(f,at='09:00',from=Date.now()){
 const d=new Date(from);
 if(+f===2)return from+3600000;
 const [h,n]=at.split(':').map(Number);
 let times=[];
 for(let j=0;j<2;j++)for(let k=0;k<(+f===1?3:1);k++){
 const a=new Date(d);a.setDate(d.getDate()+j);a.setHours((h+k*8)%24,n,0,0);if(+a>from)times.push(+a)}
 return Math.min(...times);
}
function receipt(s){
 return s.split(/\r?\n/).flatMap(line=>{
 let hit=line.trim().match(/^(.+?)[\s,|\t]+\$?(\d+(?:,\d{3})*\.\d{2})$/);
 if(!hit||/^(sub\s*total|total|balance|change|cash|visa|tax|sales tax|coupon|discount|tender|paid|amount due)\b/i.test(hit[1]))return [];
 const paid=Math.round(+hit[2].replace(/,/g,'')*100);
 return paid>0&&paid<=99999999?[{product:hit[1].slice(0,90),paid}]:[]
 }).slice(0,50)
}
function url(s,base){try{const u=new URL(s,base);if(s&&u.protocol==='https:'&&!u.username&&!u.password&&(!u.port||u.port==='443'))return u.href}catch{}return ''}
function source(raw,site){
 const output=[],seen=new Set(),now=Date.now();
 const add=(title,href,amount,ship,code='',date='',until='')=>{
  title=String(title||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,230);
  const link=url(href,site.url);
  if(!title||!link||seen.has(link)||output.length>=100||Date.parse(until)<now-86400000||Date.parse(date)<now-14*86400000)return;
  const price=amount!=null&&/^\d{1,6}(?:\.\d{1,2})?$/.test(String(amount))?Math.round(Number(amount)*100):null;
  const shipping=ship!=null&&/^\d{1,5}(?:\.\d{1,2})?$/.test(String(ship))?Math.round(Number(ship)*100):null;
  const rules=/\b(?:refurbished|used|open.box|membership|members only|subscription|subscribe|first order|autoship|renewed|pre.owned|rebate|after code|with code|w\/code|trade.in|coupon|expired|out of stock)\b/i.test(title);
  seen.add(link);output.push({title,link,shop:site.name,price,shipping,total:price!=null&&shipping!=null?price+shipping:null,code:String(code||'').slice(0,60),discount:0,skip:rules?'Check offer conditions':price==null?'Price unavailable':shipping==null?'Shipping unknown':'',until:String(until||'').slice(0,40)})
 };
 const parseItem=x=>{
  if(!x||typeof x!=='object')return;
  if(Array.isArray(x)){for(const i of x.slice(0,150))parseItem(i);return}
  if(x['@graph'])parseItem(x['@graph']);
  if(x.deals)parseItem(x.deals);
  if(site.kind==='games'&&x.dealID&&x.title&&String(x.isOnSale)==='1'){
    add(x.title,'https://www.cheapshark.com/redirect?dealID='+encodeURIComponent(x.dealID),x.salePrice,0);return
  }
  if(x.offers&&x.name){
   for(const p of [].concat(x.offers).slice(0,4)){
   if(!p||p.priceCurrency!=='USD'||/outofstock|discontinued|soldout/i.test(p.availability||''))continue;
   const rate=p.shippingDetails?.shippingRate;
   add(x.name,p.url||x.url||site.url,p.price,rate?.currency==='USD'?rate.value:null,'','',p.priceValidUntil)
   }
  }else if(x.title&&x.url&&x.currency==='USD'&&x.active!==false) add(x.title,x.url,x.price,x.shipping,x.code,x.published,x.expires)
 };
 raw=raw.trim();
 if(/^[\[{]/.test(raw))parseItem(JSON.parse(raw));
 else if(/<(?:rss|feed|rdf:RDF)\b/i.test(raw)){
  if(/<!DOCTYPE|<!ENTITY/i.test(raw))throw Error('Unsupported feed declaration');
  const xml=new DOMParser().parseFromString(raw,'application/xml');
  if(xml.querySelector('parsererror'))throw Error('Malformed XML feed');
  for(const e of Array.from(xml.querySelectorAll('item,entry')).slice(0,120)){
   const tag=n=>e.querySelector(n)?.textContent?.trim()||'';
   const title=tag('title'), prices=[...title.matchAll(/\$\s?([\d,]+(?:\.\d{1,2})?)/g)];
   const free=/\bfree shipping\b/i.test(title),code=title.match(/(?:code|coupon)\s*[:=]?\s+([A-Z0-9_-]{4,})\b/i);
   const value=prices.length===1&&!/\b(off|save|from|up to|starting|gift card|each|per month|after|credit|back)\b/i.test(title)?prices[0][1].replace(/,/g,''):null;
   add(title,e.querySelector('link')?.getAttribute('href')||tag('link'),value,free?0:null,code?.[1]||'',tag('pubDate')||tag('updated'))
  }
 }else{
  for(const s of raw.matchAll(/<script[^>]+type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){
   try{parseItem(JSON.parse(s[1]))}catch{}
  }
  if(!output.length)throw Error('No supported product data. Try an RSS feed or open the site directly.')
 }
 return output;
}
return {norm,matches,qualify,next,receipt,source,url,tokens}
})();
if(typeof module!=='undefined')module.exports=Engine;
