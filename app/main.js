'use strict';
const {app,BrowserWindow,shell,ipcMain,Notification,screen,dialog,Menu}=require('electron');
const path=require('node:path'),fs=require('node:fs'),os=require('node:os'),{spawn}=require('node:child_process');
const {getPublic,examine}=require('./public');
const smoke=process.argv.includes('--coupon-test');
const name='TNet Coupon Finder';
app.setName(name);
if(smoke)app.setPath('userData',fs.mkdtempSync(path.join(os.tmpdir(),'coupon-test-')));
if(process.platform==='win32')app.setAppUserModelId('Transformaiton.tnet-coupon-finder');
if(process.argv.includes('--tnet-uninstall')||(!smoke&&!app.requestSingleInstanceLock())){app.quit()}else{
let win,previous,updating=false;
const open=async url=>{try{await examine(url);await shell.openExternal(url);return true}catch{return false}};
function handle(channel,fn){
 ipcMain.handle(channel,async(evt,...args)=>{
  if(evt.sender!==win.webContents||evt.senderFrame!==win.webContents.mainFrame)throw Error('Unrecognized window');
  return fn(...args)
 })
}
handle('read',async url=>{try{return {body:await getPublic(url)}}catch(e){return {error:e.message.slice(0,180)}}});
handle('open',open);
handle('ping',(title,body,silent)=>{
 if(!smoke&&Notification.isSupported()){const n=new Notification({title:String(title).slice(0,80),body:String(body).slice(0,170),silent:!!silent,icon:path.join(__dirname,'assets','icon.png')});n.on('click',()=>{win.show();win.focus()});n.show()}
});
handle('size',pin=>{
 if(pin&&!previous){
  if(win.isMaximized())win.unmaximize();previous=win.getBounds();const a=screen.getDisplayMatching(previous).workArea;
  win.setMinimumSize(335,170);win.setAlwaysOnTop(true);win.setBounds({x:a.x+a.width-412,y:a.y+18,width:396,height:Math.min(a.height-24,692)});
 }else if(!pin&&previous){win.setAlwaysOnTop(false);win.setBounds(previous);win.setMinimumSize(820,580);previous=null}
});
handle('update',async()=>{
 if(smoke||updating)return 'Update unavailable during testing or another update.';
 const {response}=await dialog.showMessageBox(win,{type:'question',buttons:['Cancel','Update from GitHub'],cancelId:0,defaultId:0,message:'Install the latest version from transformaiton-ai/tnet-coupon-finder?',detail:'The app will close and reopen. Your monitors and savings stay in your desktop profile.'});
 if(response!==1)return 'Update cancelled.';
 try{
  const windows=process.platform==='win32',file=windows?'install.ps1':'install.sh';
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'coupon-update-'));
  const script=path.join(dir,file);
  const local=fs.existsSync(path.join(__dirname,file))?path.join(__dirname,file):path.join(__dirname,'..',file);
  fs.copyFileSync(local,script);
  const proc=spawn(windows?'powershell.exe':'/bin/bash',windows?['-NoProfile','-ExecutionPolicy','Bypass','-File',script]:[script],{cwd:dir,windowsHide:true,detached:true,stdio:'ignore'});
  await new Promise((resolve,reject)=>{proc.once('spawn',resolve);proc.once('error',reject)});
  updating=true;proc.unref();setTimeout(()=>app.quit(),250);return 'Downloading from GitHub. If the app does not reopen, rerun Setup.'
 }catch{return 'Could not start the update. Run Setup again.'}
});
app.on('second-instance',()=>{win?.restore();win?.show()});
app.whenReady().then(async()=>{
 Menu.setApplicationMenu(null);
 win=new BrowserWindow({width:1230,height:932,minWidth:820,minHeight:580,show:!smoke,backgroundColor:'#edf4fb',title:name,icon:path.join(__dirname,'assets','icon.png'),webPreferences:{preload:path.join(__dirname,'preload.js'),sandbox:true,contextIsolation:true,nodeIntegration:false,backgroundThrottling:false}});
 win.webContents.session.setPermissionRequestHandler((_,__,answer)=>answer(false));
 win.webContents.setWindowOpenHandler(({url})=>{if(url==='https://www.transformaiton.net/')open(url);return {action:'deny'}});
 win.webContents.on('will-navigate',e=>e.preventDefault());
 await win.loadFile(path.join(__dirname,'index.html'));
 if(smoke){
   const r=await win.webContents.executeJavaScript("document.getElementById('coach').innerText.length>0 && document.getElementById('saving').innerText.includes('15.00') && !!window.desktop");
   console.log('TNET_COUPON_SMOKE',r);app.exit(r?0:2)
 }
});
app.on('window-all-closed',()=>app.quit())
}