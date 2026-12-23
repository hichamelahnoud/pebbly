const {chromium}=require('playwright');
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
// A local synthetic test tone, not an external station dependency.
function tone(){const rate=16000,seconds=12,n=rate*seconds,b=Buffer.alloc(44+n*2);b.write('RIFF',0);b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);for(let i=0;i<n;i++)b.writeInt16LE(Math.round(10000*Math.sin(2*Math.PI*440*i/rate)),44+i*2);return b}
const root=path.resolve('tv');
const server=http.createServer((req,res)=>{const name=new URL(req.url,'http://localhost').pathname;const p=path.join(root,name==='/'?'index.html':name);if(!p.startsWith(root)){res.writeHead(403);return res.end()}fs.readFile(p,(err,buf)=>{res.writeHead(err?404:200,{'Content-Type':p.endsWith('.js')?'text/javascript':p.endsWith('.css')?'text/css':'text/html'});res.end(err?'':buf)})});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;try{
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROME,channel:process.env.CHROME?undefined:'msedge'});const page=await browser.newPage({viewport:{width:720,height:578}});const errors=[];
 await page.addInitScript(()=>{window.__commands=[];window.chrome=window.chrome||{};window.chrome.webview={postMessage:m=>window.__commands.push(m),addEventListener:(type,cb)=>{if(type==='message')window.__hostMessage=cb}}});
 await page.route('https://example.com/a.png',route=>route.fulfill({
  contentType:'image/png',
  body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','base64')
 }));
 page.on('pageerror',e=>errors.push(String(e)));await page.goto('http://127.0.0.1:'+server.address().port);
 assert.equal(await page.locator('.channel').count(),16);assert.equal(await page.locator('.channel .logo').count(),16);assert.equal(await page.locator('.channel-copy:visible').count(),16);assert.equal(await page.locator('html').getAttribute('lang'),'en');assert.equal(await page.locator('#radio').textContent(),'Radio');assert.equal(await page.locator('.channel[aria-label="Aflam TV (7)"]').count(),1);assert.equal(await page.locator('.channel[aria-label="2M Maroc"]').count(),1);const tile=await page.locator('.channel').first().boundingBox();assert.ok(tile.width>=120&&tile.height<=46);
 await page.locator('#sizeWindow').click();await page.locator('#closeWindow').click();await page.locator('.brand').dispatchEvent('mousedown',{button:0});
 await page.waitForFunction(()=>['toggle-size','close','drag'].every(x=>window.__commands.includes(x)));
 const box=await page.locator('#screen').boundingBox();assert.ok(Math.abs(box.width/box.height-16/9)<.02,JSON.stringify(box));const guide=await page.locator('.guide').boundingBox();assert.ok(guide.x>=box.x+box.width);await page.locator('#screenFull').click();await page.waitForFunction(()=>window.__commands.includes('toggle-fullscreen'));assert.equal(await page.locator('#receiverInfo .sat-grid').count(),1);assert.equal(await page.locator('#receiverInfo .sat-meter').count(),2);assert.equal(await page.locator('#infoSignal').textContent(),'—');await page.evaluate(()=>window.__hostMessage({data:'fullscreen-on'}));assert.equal(await page.locator('#topOsd:visible').count(),1);assert.equal(await page.locator('#receiverInfo:visible').count(),0);await page.waitForFunction(()=>{const r=document.querySelector('#topOsd').getBoundingClientRect();return Math.abs(r.bottom-innerHeight)<=2&&r.height>0});const top=await page.locator('#topOsd').boundingBox();assert.ok(Math.abs(top.y+top.height-578)<=2);await page.evaluate(()=>window.__hostMessage({data:'fullscreen-off'}));assert.equal(await page.locator('#receiverInfo:visible').count(),1);
 await page.locator('#radio').click();assert.equal(await page.locator('#receiverInfo:visible').count(),0);assert.equal(await page.locator('.message:visible').count(),0);assert.equal(await page.locator('#fmNeedle').count(),1);assert.equal(await page.locator('.channel').count(),42);assert.equal(await page.locator('.channel .meta').count(),42);assert.equal(await page.locator('.channel-copy:visible').count(),42);assert.ok(await page.locator('#channels').evaluate(e=>e.scrollHeight>e.clientHeight));assert.equal(await page.locator('#audio').getAttribute('controls'),null);assert.equal(await page.locator('#radioPlay').count(),1);assert.equal(await page.locator('#radio[aria-pressed=true]').count(),1);await page.locator('#search').fill('Medi 1');assert.equal(await page.locator('.channel').count(),14);await page.locator('#search').fill('');assert.equal(await page.locator('.channel').count(),42);
 assert.equal(await page.locator('#radioStage:visible').count(),1);assert.equal(await page.locator('#radioDigits svg').count(),4);
 const wav=tone();
 await page.route('https://medradio.ice.infomaniak.ch/**',route=>route.fulfill({status:200,contentType:'audio/wav',headers:{'access-control-allow-origin':'*'},body:wav}));
 await page.locator('.channel[aria-label="Med Radio - 88.2 FM"]').click();
 assert.equal(await page.locator('#radioDigits').getAttribute('aria-label'),'88.2');assert.equal(await page.locator('#radioFrequency').textContent(),'88.2 FM');
 await page.waitForFunction(()=>document.querySelector('#radioState').textContent==='ON AIR');
 await page.waitForFunction(()=>{const c=document.querySelector('#radioWave');return c.getContext('2d').getImageData(0,0,c.width,c.height-4).data.some((v,i)=>i%4===3&&v>150)});
 assert.equal(await page.locator('#radioSpectrumState').textContent(),'Live FFT');
 assert.equal(await page.locator('.fm-display #radioWave').count(),1);
 assert.equal(await page.locator('.fm-display #radioName').count(),1);
 assert.equal(await page.locator('.fm-ticks i').count(),206);
 assert.equal(await page.evaluate(()=>$('fmNeedle').style.left===document.querySelector('.fm-ticks').children[7].style.left),true);
 await page.locator('#closeWindow').click();
 assert.equal(await page.evaluate(()=>audio.paused),false);
 assert.equal(await page.locator('#radioPreset').textContent(),'03');
 assert.ok(await page.locator('#radioDigits .seg-ghost').count()>0);
 assert.equal(await page.locator('#radioDigits .seg-ghost').first().evaluate(e=>getComputedStyle(e).opacity),'0.16');
 assert.equal(await page.locator('#radioDigits .seg-on').first().evaluate(e=>getComputedStyle(e).fill),'rgb(16, 56, 62)');
 assert.equal(await page.locator('#radioPlay').evaluate(e=>getComputedStyle(e).borderRadius),'6px');
 assert.equal(await page.locator('#radioDigits').evaluate(e=>getComputedStyle(e).transform),'none');
 async function chooseDisplay(id){
  await page.locator('#faceButton').click();
  const menu=page.locator('#faceMenu');
  assert.ok(await menu.isVisible());
  await menu.locator('[data-id="'+id+'"]').click();
  assert.ok(await menu.isHidden());
  assert.equal(await page.locator('#radioDisplay').getAttribute('data-theme'),id);
 }
 await chooseDisplay('drive');
 for(const [width,height] of [[560,470],[900,600],[926,635],[1440,900],[720,578]]){
  await page.setViewportSize({width,height});
  await page.waitForFunction(()=>{const wave=$('radioWave');return Math.abs(wave.width-wave.getBoundingClientRect().width*devicePixelRatio)<2});
  const layout=await page.evaluate(()=>{
   const rect=s=>document.querySelector(s).getBoundingClientRect().toJSON();
   return {band:rect('#radioBand'),unit:rect('#radioUnit'),glyph:rect('#radioDigits svg'),line:rect('.fm-display-line'),wave:rect('#radioWave'),scale:rect('.fm-scale'),display:rect('#radioDisplay'),digits:rect('#radioDigits'),clock:rect('#lcdTime svg')};
  });
  const {wave,scale,display,digits,clock,glyph,line,band,unit}=layout;
  assert.ok(band.width>0&&unit.width>0&&band.right<=digits.left&&unit.left>=digits.right,JSON.stringify(layout));
  assert.ok(Math.abs(digits.left+digits.right-line.left-line.right)<3,JSON.stringify(layout));
  if(width>=900)assert.ok(glyph.height>=60&&glyph.height>clock.height*1.45&&glyph.width>=30,JSON.stringify(layout));
  assert.ok(Math.abs(wave.left-scale.left)<2&&Math.abs(wave.right-scale.right)<2,JSON.stringify(layout));
  assert.ok(wave.height>=20&&wave.bottom<=scale.top+1&&scale.bottom<=display.bottom&&digits.bottom<=wave.top&&clock.width>35,JSON.stringify(layout));
 }
 for(const id of ['home','studio','night']) await chooseDisplay(id);
 await chooseDisplay('vfd');
 assert.equal(await page.locator('#radioDisplay').getAttribute('data-theme'),'vfd');
 assert.equal(await page.locator('#radioDigits .seg-on').first().evaluate(e=>getComputedStyle(e).fill),'rgb(166, 220, 255)');
 await chooseDisplay('green');
 assert.equal(await page.locator('#radioDisplay').getAttribute('data-theme'),'green');
 await chooseDisplay('white');
 assert.equal(await page.locator('#radioDisplay').getAttribute('data-theme'),'white');
 await chooseDisplay('cyan');
 await page.evaluate(()=>window.__hostMessage({data:{kind:'radio-weather',weather:{temp:19.2,code:2,day:true,fetched:Date.now()/1000,city:'Test city'}}}));
 assert.equal(await page.locator('#lcdTemp').textContent(),'19°C');
 assert.equal(await page.locator('#lcdWeatherText').textContent(),'Partly cloudy');
 assert.match(await page.locator('#lcdTime').textContent(),/^\d{2}:\d{2}$/);


 for(const size of [{width:900,height:580},{width:720,height:578}]){
  await page.setViewportSize(size);
  const bounds=await page.evaluate(()=>{const rect=id=>{const r=document.querySelector(id).getBoundingClientRect();return {top:r.top,bottom:r.bottom,height:r.height}};return {stage:rect('#radioStage'),controls:rect('.fm-controls'),display:rect('.fm-display'),spectrum:rect('#radioWave'),program:rect('.fm-program')}});
  assert.ok(bounds.controls.bottom<=bounds.stage.bottom+1,JSON.stringify({size,...bounds}));
  assert.ok(bounds.spectrum.height>=20&&bounds.spectrum.bottom<=bounds.display.bottom+1&&bounds.display.bottom<=bounds.program.top+1,JSON.stringify({size,...bounds}));
  const digits=await page.locator('#radioDigits').boundingBox();assert.ok(digits.height>=61);
  await page.waitForFunction(()=>{const c=document.querySelector('#radioWave'),r=c.getBoundingClientRect(),d=Math.min(3,window.devicePixelRatio||1);return Math.abs(c.width-Math.round(r.width*d))<=1&&Math.abs(c.height-Math.round(r.height*d))<=1});

 }

 await page.locator('#radioPlay').click();await page.waitForFunction(()=>document.querySelector('#radioState').textContent==='Paused');
 await page.locator('#radioMute').click();assert.equal(await page.locator('#radioMute').getAttribute('aria-pressed'),'true');
 await page.evaluate(()=>radioStation(radios.find(r=>r.name==='Saad Al-Ghamdi')));
 assert.equal(await page.locator('#radioDigits').textContent(),'Saad Al-Ghamdi');
 assert.equal(await page.locator('#radioDisplay').getAttribute('data-station-type'),'online');
 await chooseDisplay('vfd');
 assert.equal(await page.evaluate(()=>localStorage.getItem('pebbly-radio-theme-v7')),'vfd');
 await chooseDisplay('cyan');


 await page.locator('#iptv').click();await page.locator('[name=name]').fill('قناة تجريبية');await page.locator('[name=url]').fill('https://example.com/live.m3u8');await page.locator('button[type=submit]').click();assert.equal(await page.locator('.channel').count(),1);
 await page.reload();await page.locator('#iptv').click();assert.equal(await page.locator('.channel').count(),1);await page.locator('.remove').click();assert.equal(await page.locator('.channel').count(),0);
 await page.locator('#import').setInputFiles({name:'channels.m3u',mimeType:'text/plain',buffer:Buffer.from('#EXTM3U\n#EXTINF:-1 tvg-logo="https://example.com/a.png",الأولى\nhttps://example.com/a.m3u8\n#EXTINF:-1,الثانية\nhttps://example.com/b.m3u8')});
 await page.waitForFunction(()=>document.querySelectorAll('.channel').length===2);assert.equal(await page.locator('.channel .logo').first().getAttribute('src'),'https://example.com/a.png');
 await page.locator('#tnt').click();assert.equal(await page.locator('.channel').count(),16);await page.locator('#tabs').hover();await page.mouse.wheel(0,120);await page.waitForFunction(()=>window.__commands.includes('next'));
 await page.click('#manage');await page.selectOption('#family','radio');
 await page.fill('#editName','Test radio');await page.fill('#editFM','98.1');
 await page.fill('#editLinks','https://example.com/a.mp3');
 await page.click('#commitEntry');assert.equal(await page.textContent('#feedback'),'Saved');
 await page.reload();await page.click('#radio');
 assert.equal(await page.locator('.channel[aria-label="Test radio - 98.1 FM"]').count(),1);
 await page.click('#manage');await page.click('#restore');await page.click('#exitLib');
 await page.click('#sleep');assert.ok(await page.isVisible('#dream'));
 assert.equal(await page.locator('#choices button').count(),10);
 await page.click('#dreamPlay');
 for(const b of await page.locator('#choices button').all())await b.click();
 assert.equal(await page.textContent('#sceneName'),'Window lights');
 await page.selectOption('#melody',{index:1});
 await page.selectOption('#dreamTimer',{index:1});
 assert.equal(await page.inputValue('#sleepTime'),'15 min');
 await page.click('#closeWindow');assert.equal(await page.getAttribute('#dreamPlay','aria-label'),'Pause soundscape');
 await page.click('#radio');assert.equal(await page.getAttribute('#dreamPlay','aria-label'),'Play soundscape');
 assert.deepEqual(errors,[]);console.log('PASS: numbered receiver guide, fullscreen command, 42 radio stations and IPTV.');
}finally{if(browser)await browser.close();server.close();}})().catch(e=>{console.error(e);process.exitCode=1});