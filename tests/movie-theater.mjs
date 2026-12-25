import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const html=await readFile(new URL('../index.html',import.meta.url));
const jpg=await readFile(new URL('../movie-theater.jpg',import.meta.url));
const server=createServer((req,res)=>{
 if(req.url==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html);}
 else if(req.url==='/movie-theater.jpg'){res.writeHead(200,{'Content-Type':'image/jpeg'}).end(jpg);}
 else res.writeHead(404).end();
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser=await chromium.launch({executablePath:process.env.RTRN_CHROMIUM_PATH||undefined,args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
const url='http://127.0.0.1:'+server.address().port;
const seatIds=['cameraBox','rtrnSecondBox','rtrnSeatPlaceholder3','rtrnSeatPlaceholder4','rtrnSeatPlaceholder5'];
const layout=page=>page.locator('#rtrnMovieLayout');
const frame=page=>page.locator('#framePortraits [data-frame-id="movie-theater-screen"] img');
const options={desktop:{width:1280,height:900},phone:{width:390,height:844}};
async function checkSeats(page,count){
 await page.waitForFunction(({ids,count})=>ids.filter(id=>{
   const e=document.getElementById(id);
   return !e.hidden&&e.getBoundingClientRect().width>0;
 }).length===count,{ids:seatIds,count});
 const {seats,overflow}=await page.evaluate(ids=>{
  const stage=document.querySelector('#stage').getBoundingClientRect();
  const seats=ids.map(id=>document.getElementById(id).getBoundingClientRect()).filter(r=>r.width&&r.height).map(r=>({
   x:(r.x-stage.x)/stage.width*100,y:(r.y-stage.y)/stage.height*100,w:r.width/stage.width*100,h:r.height/stage.height*100,
  }));
  return {seats,overflow:document.documentElement.scrollWidth>innerWidth+1};
 },seatIds);
 assert(!overflow,'The studio should fit the viewport');
 const overlap=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
 for(const [i,s] of seats.entries()){
  assert(s.x>=20.9&&s.x+s.w<=79.05&&s.y>=13.0&&s.y+s.h<=64.1,JSON.stringify(s));
  assert(seats.slice(i+1).every(other=>!overlap(s,other)),'No camera boxes may overlap');
 }
 if(count===1)assert(seats[0].w>=54&&seats[0].h>=46,'Solo fills the movie screen');
}
try {
 for(const [device,viewport] of Object.entries(options)){
  const ctx=await browser.newContext({viewport,isMobile:device==='phone',hasTouch:device==='phone',reducedMotion:'reduce'});
  const page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url);
  await page.locator('#sceneFold > summary').click();
  const theater=page.locator('button[data-scene="movie-theater"]');
  await theater.locator('xpath=ancestor::details[contains(@class,"scene-category")]/summary').click();
  await theater.click();
  await page.waitForFunction(()=>document.querySelector('#stageBackgroundImage').src.endsWith('/movie-theater.jpg')&&document.querySelector('#stageBackgroundImage').naturalWidth===1600);
  await checkSeats(page,1);
  if(device==='desktop'&&process.env.RTRN_MOVIE_PREVIEWS)await page.locator('#stage').screenshot({path:process.env.RTRN_MOVIE_PREVIEWS+'/solo.png'});
  for(const n of [2,3,4]){
   await layout(page).selectOption(String(n));await checkSeats(page,n);
  }
  if(device==='desktop'&&process.env.RTRN_MOVIE_PREVIEWS)await page.locator('#stage').screenshot({path:process.env.RTRN_MOVIE_PREVIEWS+'/four.png'});
  await page.locator('#rtrnSeatQuick').selectOption('1');await checkSeats(page,1);
  await page.locator('#rtrnSeatQuick').selectOption('4');await checkSeats(page,4);
  await layout(page).selectOption('0');await checkSeats(page,0);
  await page.locator('#rtrnMoviePhoto').click();
  assert.equal(await page.locator('#wallFramesFold').evaluate(n=>n.open),true);
  const photo=await page.evaluate(()=>{
   const c=document.createElement('canvas');c.width=96;c.height=48;
   const x=c.getContext('2d');x.fillStyle='#dc2ac0';x.fillRect(0,0,96,48);return c.toDataURL().split(',')[1];
  });
  await page.getByLabel('Upload Movie screen photo',{exact:true}).setInputFiles({
   name:'Theater test.png',mimeType:'image/png',buffer:Buffer.from(photo,'base64')
  });
  await page.waitForFunction(()=>document.querySelector('[data-frame-id="movie-theater-screen"] img')?.naturalWidth);
  await layout(page).selectOption('4');await checkSeats(page,4);
  assert(await frame(page).isVisible(),'The photo remains on the screen behind videos');
  await layout(page).selectOption('0');
  await page.reload();
  await checkSeats(page,0);
  assert.equal(await layout(page).inputValue(),'0');
  await page.waitForFunction(()=>document.querySelector('[data-frame-id="movie-theater-screen"] img')?.naturalWidth);
  if(device==='desktop'){
   await page.locator('#rtrnRecordQuick').click();
   await page.waitForFunction(()=>!document.getElementById('rtrnStopRecordQuick').disabled);
   await page.waitForTimeout(750);
   await page.locator('#rtrnStopRecordQuick').click();
   await page.waitForFunction(()=>document.getElementById('rtrnVideoDownload').href.startsWith('blob:'));
   const pixel=await page.evaluate(async()=>{
    const v=document.createElement('video');v.muted=true;v.preload='auto';
    await new Promise((resolve,reject)=>{v.onloadeddata=resolve;v.onerror=reject;v.src=document.getElementById('rtrnVideoDownload').href;});
    const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;
    const x=c.getContext('2d');x.drawImage(v,0,0);
    return [...x.getImageData(Math.round(c.width*.5),Math.round(c.height*.37),1,1).data].slice(0,3);
   });
   assert(pixel.every((c,i)=>Math.abs(c-[220,42,192][i])<45),'Photo missing in recording: '+pixel);
  }else{
   for(const [width,height] of [[320,640],[412,915],[844,390]]){
    await page.setViewportSize({width,height});await layout(page).selectOption('1');await checkSeats(page,1);
    await layout(page).selectOption('4');await checkSeats(page,4);
   }
  }
  await page.locator('#rtrnMoviePhoto').click();
  await page.locator('.frame-edit-card[data-frame-id="movie-theater-screen"]').getByRole('button',{name:/Restore original/}).click();
  assert(await frame(page).isHidden(),'The blank movie screen can be restored');
  assert.deepEqual(errors,[]);
  await ctx.close();
 }
 console.log('Movie Theater: Solo, 2–4 guests, photo-only, reload, restore, desktop recording, and mobile sizes passed');
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
