'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),e=require('../app/engine'),{publicV4}=require('../app/public');
const m={product:'Harbor Hound',variant:'salmon 30 lb',exclude:'chicken, autoship',paid:6499,target:5500};
test('requires every word, exact size and negative filters',()=>{
 assert(e.matches(m,'30lb Harbor Hound • Salmon & rice'));
 for(const t of ['Harbor Hound salmon 15 lb','Harbor Hound salmon 130lb','Harbor Hound 30lb chicken','Harbor Hound salmon 30lb autoship'])assert(!e.matches(m,t))
});
test('threshold is inclusive and reference price is strict',()=>{
 assert(e.qualify(m,{total:5500}));
 for(const total of [5501,null,undefined,-1,6499])assert(!e.qualify(m,{total}));
 assert(!e.qualify({...m,target:7000},{total:6499}));assert(!e.qualify(m,{total:100,skip:'subscription'}));assert(!e.qualify({...m,paused:true},{total:1}))
});
test('schedules cross midnight and respect the local clock',()=>{
 const day=h=>+new Date(2026,0,6,h);
 assert.equal(e.next(0,'09:00',day(8)),day(9));assert.equal(e.next(0,'09:00',day(9)),day(33));
 assert.equal(e.next(1,'09:00',day(9)),day(17));assert.equal(e.next(1,'09:00',day(18)),day(25));assert.equal(e.next(2,'09:00',day(23)),day(24))
});
test('receipt uses cents and excludes totals and tax',()=>assert.deepEqual(e.receipt('Rice, $1.99\nPods\t9.25\nSales tax 0.60\nTOTAL 11.84'),[{product:'Rice',paid:199},{product:'Pods',paid:925}]));
test('JSON deals deduplicate links and reject unsafe schemes',()=>{
 const x={title:'Monitor',price:41,shipping:5.99,url:'https://example.org/a',currency:'USD'};
 const out=e.source(JSON.stringify([x,x,{...x,url:'file:///etc'},{...x,url:'https://example.org/b',expires:'2000-01-01'}]),{name:'Fixture',url:'https://example.org'});assert.equal(out.length,1);assert.equal(out[0].total,4699)
});
test('unknown shipping stays unconfirmed and unavailable variants are skipped',()=>{
 const page='<script type="application/ld+json">'+JSON.stringify({'@type':'Product',name:'Beans',offers:[{price:5,priceCurrency:'USD',availability:'OutOfStock'},{price:6,priceCurrency:'USD'}]})+'</script>';
 const [one]=e.source(page,{url:'https://example.org/item'});assert.equal(one.price,600);assert.equal(one.total,null);assert(one.skip);
 assert.throws(()=>e.source('<html>login</html>',{}))
});
test('CheapShark uses the provided redirect and accounts for digital shipping',()=>{
 const out=e.source('[{"title":"Test Game","dealID":"a+b","isOnSale":"1","salePrice":"5.55"}]',{kind:'games',url:'https://www.cheapshark.com/'});
 assert.equal(out[0].total,555);assert(out[0].link.endsWith('dealID=a%2Bb'))
});
test('source requests reject private ranges and unsafe URLs',()=>{
 for(const address of ['127.0.0.1','10.1.2.3','192.168.1.1','169.254.169.254','172.16.0.1','::1','100.66.1.1'])assert(!publicV4(address));
 assert(publicV4('8.8.8.8'));assert(!e.url('https://name:pass@example.org'));assert(!e.url('javascript:void(0)'))
});
