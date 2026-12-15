'use strict';
const https=require('node:https'),dns=require('node:dns').promises,net=require('node:net');
function publicV4(address){
 if(net.isIP(address)!==4)return false;
 const [a,b,c]=address.split('.').map(Number);
 return ![0,10,127].includes(a)&&a<224&&!(a===169&&b===254)&&!(a===172&&b>=16&&b<32)&&!(a===100&&b>=64&&b<128)&&!(a===192&&[0,168].includes(b))&&!(a===198&&(b===18||b===19||b===51&&c===100))&&!(a===203&&b===0&&c===113)
}
async function examine(s){
 if(typeof s!=='string'||s.length>2500)throw Error('Invalid URL');
 const u=new URL(s);
 if(u.protocol!=='https:'||u.port||u.username||u.password||!u.hostname.includes('.')||net.isIP(u.hostname)||/\.(local|lan|localhost|internal|home)\.?$/i.test(u.hostname))throw Error('Use a public HTTPS address');
 const ips=await dns.resolve4(u.hostname);
 if(!ips.length||!ips.every(publicV4))throw Error('Non-public address blocked');
 return {u,ip:ips[0]}
}
async function getPublic(s,left=3){
 const {u,ip}=await examine(s);
 if(/(^|\.)(facebook\.com|craigslist\.org)\.?$/i.test(u.hostname))throw Error('Use native marketplace alerts for this source.');
 return new Promise((resolve,reject)=>{
 const req=https.get(u,{agent:false,family:4,lookup:(_host,_opts,cb)=>cb(null,ip,4),headers:{'User-Agent':'TNet-Coupon-Finder/1.0 (+https://www.transformaiton.net/)','Accept':'application/rss+xml, application/json, application/xml, text/html, */*'}},res=>{
  if(res.statusCode>=300&&res.statusCode<400&&res.headers.location&&left>0){
    res.destroy();try{resolve(getPublic(new URL(res.headers.location,u).href,left-1))}catch(e){reject(e)}return
  }
  if(res.statusCode!==200){res.destroy();reject(Error('Source returned HTTP '+res.statusCode));return}
  let size=0;const chunks=[];
  res.on('data',chunk=>{size+=chunk.length;if(size>3000000){reject(Error('Source exceeds 3 MB'));res.destroy()}else chunks.push(chunk)});
  res.on('error',reject);res.on('end',()=>resolve(Buffer.concat(chunks).toString('utf8')))
 });
 const timer=setTimeout(()=>req.destroy(Error('Source timed out')),15000);
 req.on('error',reject);req.on('close',()=>clearTimeout(timer));
 })
}
module.exports={publicV4,getPublic,examine};
