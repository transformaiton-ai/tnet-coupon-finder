'use strict';
// Optional local browser mode. No remote clients, account access or cookies.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {getPublic}=require('./public');
const secret=crypto.randomBytes(32).toString('hex');
const root='http://127.0.0.1:19743';
const types={html:'text/html',png:'image/png',js:'text/javascript',css:'text/css'};
const files=['index.html','logo.png','alo.png','app.js','sources.js','engine.js','live.css'];
const server=http.createServer(async(req,res)=>{
 function send(code,text,type='text/plain'){res.writeHead(code,{'Content-Type':type+'; charset=utf-8','X-Content-Type-Options':'nosniff','Cache-Control':'no-store','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer'});res.end(text)}
 if(req.headers.host!=='127.0.0.1:19743')return send(403,'Loopback only.');
 const file=req.url==='/'?'index.html':req.url.slice(1);
 if(req.method==='POST'&&req.url==='/read'&&req.headers.origin===root&&req.headers['x-coupon-session']===secret){
  let data='';req.setEncoding('utf8');
  for await(const chunk of req){data+=chunk;if(data.length>2500)return send(413,'URL too long')}
  try{return send(200,JSON.stringify({body:await getPublic(data)}),'application/json')}catch(e){return send(200,JSON.stringify({error:String(e.message).slice(0,180)}),'application/json')}
 }
 if(req.method!=='GET')return send(405,'Invalid request');
 if(file==='browser.js')return send(200,'window.desktop={browser:true,read:async url=>(await fetch("/read",{method:"POST",headers:{"X-Coupon-Session":"'+secret+'"},body:url})).json(),open:async url=>{window.open(url,"_blank","noopener,noreferrer");return true},size:()=>{},ping:()=>{},update:async()=>"Rerun Setup from the current GitHub source to update browser mode."};','text/javascript');
 if(!files.includes(file))return send(404,'Not found');
 let data=fs.readFileSync(path.join(__dirname,file));
 if(file==='index.html')data=data.toString().replace("connect-src 'none'","connect-src 'self'").replace('<script src="sources.js">','<script src="browser.js"></script><script src="sources.js">').replace('Widget ↗','Compact view').replace('1.0 pilot','1.0 browser');
 send(200,data,types[file.split('.').pop()])
});
server.listen(19743,'127.0.0.1',()=>console.log('Open '+root+'/ in your browser. Keep this terminal running. Press Ctrl+C to stop.'));
server.on('error',e=>{console.error('Could not start browser mode: '+e.message);process.exitCode=1});
